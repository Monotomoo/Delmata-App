import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { ROUTE_CITIES, ALL_CITIES_ORDERED } from '../data/mockData';

const JourneyContext = createContext(null);

// Build the initial suggested route from a start city + trip length
function buildSuggestedRoute(startCityId, tripDays) {
  const idx = ALL_CITIES_ORDERED.indexOf(startCityId || 'zagreb');
  const safeIdx = idx === -1 ? 0 : idx;
  return ALL_CITIES_ORDERED.slice(safeIdx, safeIdx + tripDays);
}

export function JourneyProvider({ children }) {
  // Global step: 0=VibeSelect, 1=OriginMap, 2=TimeBlocker, 3=FinalRouting
  const [step, setStep] = useState(0);

  // Vibes
  const [selectedVibes, setSelectedVibes] = useState([]);

  // Trip configuration
  const [tripDays, setTripDays] = useState(4);
  const [startCityId, setStartCityId] = useState(null);

  // The actual route — mutable so user can swap in a different next city
  // Initialized when journey begins (step 1 → 2)
  const [userRoute, setUserRoute] = useState([]);

  // Day tracking (1-indexed)
  const [currentDay, setCurrentDay] = useState(1);

  // Each completed day entry: { day, cityId, cityName, slots, addons }
  const [completedDays, setCompletedDays] = useState([]);

  // True while the map is flying to the next city between days
  const [dayTransitioning, setDayTransitioning] = useState(false);

  // True while the "choose next city" panel is shown between days
  const [choosingNextCity, setChoosingNextCity] = useState(false);

  // Live slot selections for the current day (updated by TimeBlocker, read by map overlay)
  const [currentDaySlots, setCurrentDaySlots] = useState({ morning: null, evening: null });

  // ── Computed ──────────────────────────────────────────────────────────────

  // Every city in the route is a full planning day
  const totalDays = userRoute.length;

  const currentRouteCity = useMemo(
    () => ROUTE_CITIES.find((c) => c.id === userRoute[currentDay - 1]) || null,
    [currentDay, userRoute]
  );

  // Suggested next city (position currentDay in userRoute, before user may change it)
  const suggestedNextCity = useMemo(
    () => (currentDay < totalDays ? ROUTE_CITIES.find((c) => c.id === userRoute[currentDay]) || null : null),
    [currentDay, userRoute, totalDays]
  );

  // For backward compatibility — same as suggestedNextCity during active journey
  const nextRouteCity = suggestedNextCity;

  // Full route as city objects
  const routeCitiesOrdered = useMemo(
    () => userRoute.map((id) => ROUTE_CITIES.find((c) => c.id === id)).filter(Boolean),
    [userRoute]
  );

  // ── Actions ──────────────────────────────────────────────────────────────
  const toggleVibe = (vibeId) => {
    setSelectedVibes((prev) => {
      if (prev.includes(vibeId)) return prev.filter((v) => v !== vibeId);
      if (prev.length >= 2) return prev;
      return [...prev, vibeId];
    });
  };

  // Called when user clicks "Begin Journey" in MapView step 1
  // Seeds the mutable userRoute from start city + tripDays
  const beginJourney = useCallback(() => {
    const route = buildSuggestedRoute(startCityId, tripDays);
    setUserRoute(route);
    setStep(2);
  }, [startCityId, tripDays]);

  /**
   * Called by TimeBlocker "Next Day" button.
   * Saves this day's data.
   * - Last day → fly out → step 3
   * - Otherwise → show city picker (choosingNextCity = true)
   */
  const advanceDay = (dayData) => {
    const dayRecord = {
      day: currentDay,
      cityId: currentRouteCity.id,
      cityName: currentRouteCity.name,
      slots: dayData.slots,
      addons: dayData.addons,
    };
    setCompletedDays((prev) => [...prev, dayRecord]);

    if (currentDay >= totalDays) {
      // Last day — go straight to summary
      setDayTransitioning(true);
      setTimeout(() => {
        setStep(3);
        setDayTransitioning(false);
      }, 2600);
    } else {
      // Show city picker — user chooses where to go next
      setChoosingNextCity(true);
    }
  };

  /**
   * Called when user confirms the next city in ChooseNextCityPanel.
   * Swaps the chosen city into position `currentDay` of userRoute,
   * then triggers the map fly transition.
   */
  const confirmNextCity = useCallback((cityId) => {
    setUserRoute((prev) => {
      const next = [...prev];
      next[currentDay] = cityId;
      return next;
    });
    setChoosingNextCity(false);
    setDayTransitioning(true);
    setCurrentDay((d) => d + 1);
  }, [currentDay]);

  // Called by MapView after the flyTo animation completes
  const clearDayTransition = () => setDayTransitioning(false);

  const reset = () => {
    setStep(0);
    setSelectedVibes([]);
    setCurrentDay(1);
    setCompletedDays([]);
    setDayTransitioning(false);
    setChoosingNextCity(false);
    setCurrentDaySlots({ morning: null, evening: null });
    setTripDays(4);
    setStartCityId(null);
    setUserRoute([]);
  };

  return (
    <JourneyContext.Provider
      value={{
        step,
        setStep,
        selectedVibes,
        setSelectedVibes,
        toggleVibe,
        currentDay,
        currentRouteCity,
        nextRouteCity,
        suggestedNextCity,
        routeCitiesOrdered,
        completedDays,
        dayTransitioning,
        advanceDay,
        clearDayTransition,
        choosingNextCity,
        confirmNextCity,
        beginJourney,
        reset,
        // Trip configuration
        tripDays,
        setTripDays,
        startCityId,
        setStartCityId,
        userRoute,
        totalDays,
        currentDaySlots,
        setCurrentDaySlots,
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
}

export const useJourney = () => {
  const ctx = useContext(JourneyContext);
  if (!ctx) throw new Error('useJourney must be used within JourneyProvider');
  return ctx;
};
