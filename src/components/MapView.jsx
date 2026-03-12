import { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import MapGL, { Marker, Source, Layer } from 'react-map-gl';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronRight, Sparkles, Navigation, Check,
  Crown, CheckCircle2, MousePointer, Mail,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';
import { ROUTE_CITIES, VIBES } from '../data/mockData';
import TimeBlocker from './TimeBlocker';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;
const INITIAL_VIEW = { longitude: 15.6, latitude: 45.2, zoom: 5.4 };
const NAVY      = '#0F2544';
const PANEL_BG  = 'linear-gradient(180deg, #07101F 0%, #0A1628 100%)';
const DARK_SURF = '#0C1A30';
const DARK_CARD = '#0F2040';
const D_BORDER  = 'rgba(255,255,255,0.07)';
const D_BORDER2 = 'rgba(255,255,255,0.13)';
const T_PRI     = '#EFF6FF';
const T_SEC     = '#7AAAC8';
const T_MUTED   = '#3A5F7A';

// ─── Build Route GeoJSON from a userRoute array ───────────────────────────────
function buildRouteGeoJSON(userRoute, completedDayCount) {
  const features_done = [];
  const features_upcoming = [];
  for (let i = 0; i < userRoute.length - 1; i++) {
    const fromCity = ROUTE_CITIES.find((c) => c.id === userRoute[i]);
    const toCity   = ROUTE_CITIES.find((c) => c.id === userRoute[i + 1]);
    if (!fromCity || !toCity) continue;
    const isDone = i < completedDayCount;
    const midLng = (fromCity.coords[0] + toCity.coords[0]) / 2;
    const midLat = (fromCity.coords[1] + toCity.coords[1]) / 2;
    const offsetLng = (toCity.coords[1] - fromCity.coords[1]) * 0.18;
    const offsetLat = -(toCity.coords[0] - fromCity.coords[0]) * 0.18;
    const feature = {
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: [fromCity.coords, [midLng + offsetLng, midLat + offsetLat], toCity.coords],
      },
      properties: { segment: i },
    };
    (isDone ? features_done : features_upcoming).push(feature);
  }
  return {
    done:     { type: 'FeatureCollection', features: features_done },
    upcoming: { type: 'FeatureCollection', features: features_upcoming },
  };
}

// ─── Layer definitions ────────────────────────────────────────────────────────
const makeGlowLayer = (id, color, w, blur, opacity) => ({
  id, type: 'line',
  paint: { 'line-color': color, 'line-width': w, 'line-opacity': opacity, 'line-blur': blur },
  layout: { 'line-join': 'round', 'line-cap': 'round' },
});
const makeDashLayer = (id, color, w, opacity, dash) => ({
  id, type: 'line',
  paint: { 'line-color': color, 'line-width': w, 'line-opacity': opacity, ...(dash ? { 'line-dasharray': dash } : {}) },
  layout: { 'line-join': 'round', 'line-cap': 'round' },
});

const DONE_GLOW     = makeGlowLayer('seg-done-glow', '#F59E0B', 16, 10, 0.35);
const DONE_MID      = makeGlowLayer('seg-done-mid',  '#D97706', 7,  3,  0.7);
const DONE_CORE     = makeDashLayer('seg-done-core',  '#92400E', 3,  1.0);
const UPCOMING_DASH = makeDashLayer('seg-upcoming',   '#64748B', 2.5, 0.55, [6, 5]);

// ─── City Marker ──────────────────────────────────────────────────────────────
function CityMarker({ city, state, onClick, isStartPick }) {
  const isPulse    = state === 'current';
  const isDone     = state === 'done';
  const isStart    = state === 'start';   // chosen start city in step 1
  const isUpcoming = state === 'upcoming';
  const isClickable = !!onClick;

  return (
    <Marker longitude={city.coords[0]} latitude={city.coords[1]} anchor="center">
      <div
        className="relative flex items-center justify-center group"
        style={{ cursor: isClickable ? 'pointer' : 'default' }}
        onClick={onClick}
      >
        {/* Pulse rings for current city in journey OR chosen start */}
        {(isPulse || isStart) && (
          <>
            <div className="absolute w-14 h-14 rounded-full glow-pulse"
              style={{ background: `${city.color}30` }} />
            <div className="absolute w-8 h-8 rounded-full"
              style={{ background: `${city.color}45`, animation: 'glow-pulse 2s ease-in-out infinite 0.6s' }} />
          </>
        )}
        {/* Hover ring when picking start */}
        {isStartPick && !isStart && (
          <div className="absolute w-10 h-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ background: `${city.color}25`, border: `1.5px solid ${city.color}60` }} />
        )}
        <div
          className="relative rounded-full transition-all duration-300"
          style={{
            width:     isPulse || isStart ? 20 : isDone ? 18 : 14,
            height:    isPulse || isStart ? 20 : isDone ? 18 : 14,
            background: isDone || isStart ? city.color : isPulse ? city.color : `${city.color}55`,
            boxShadow:  isPulse || isDone || isStart
              ? `0 0 0 3px white, 0 0 0 5px ${city.color}60, 0 4px 12px rgba(0,0,0,0.2)`
              : '0 0 0 2.5px white, 0 2px 8px rgba(0,0,0,0.25)',
            opacity: isUpcoming ? 0.65 : 1,
          }}
        />
        {/* Tooltip */}
        <div
          className="absolute bottom-full mb-2 px-3 py-2 rounded-xl text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
          style={{
            background:     'rgba(15,37,68,0.96)',
            border:         `1px solid ${city.color}55`,
            backdropFilter: 'blur(12px)',
            boxShadow:      '0 8px 24px rgba(0,0,0,0.25)',
          }}
        >
          <p className="font-bold text-white leading-none">{city.name}</p>
          <p className="mt-0.5 leading-none" style={{ color: city.color, fontSize: '0.6rem' }}>
            {state === 'done'     ? '✓ Visited'
             : state === 'start'  ? '★ Start here'
             : state === 'current'? '● Now here'
             : isStartPick ? 'Click to start here'
             : 'Coming up'}
          </p>
        </div>
      </div>
    </Marker>
  );
}

// ─── Day Transition Overlay (on map) ─────────────────────────────────────────
function DayTransitionOverlay({ fromCity, toCity }) {
  return (
    <motion.div
      className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
    >
      <div
        className="flex items-center gap-4 px-6 py-4 rounded-2xl"
        style={{
          background:     'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(20px)',
          border:         `1.5px solid ${toCity?.color || '#F59E0B'}45`,
          boxShadow:      `0 16px 48px rgba(0,0,0,0.15), 0 0 0 1px ${toCity?.color || '#F59E0B'}20`,
        }}
      >
        <div className="text-center">
          <div className="w-3 h-3 rounded-full mx-auto mb-1.5" style={{ background: fromCity?.color }} />
          <p className="text-xs font-medium" style={{ color: '#64748B' }}>{fromCity?.name}</p>
        </div>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <motion.div key={i} className="w-2 h-2 rounded-full"
              style={{ background: toCity?.color || '#F59E0B' }}
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
              transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
            />
          ))}
        </div>
        <div className="text-center">
          <div className="w-4 h-4 rounded-full mx-auto mb-1.5"
            style={{ background: toCity?.color, boxShadow: `0 0 10px ${toCity?.color}` }} />
          <p className="text-xs font-bold" style={{ color: NAVY }}>{toCity?.name}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Begin Journey Panel (right panel, step 1) ────────────────────────────────
function BeginJourneyPanel({ onBegin, selectedVibes, startCityId, routeCitiesOrdered, tripDays }) {
  const startCity = ROUTE_CITIES.find((c) => c.id === startCityId);
  const hasStart = !!startCityId;

  return (
    <motion.div
      className="absolute inset-0 flex flex-col"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Brand header */}
      <div className="flex-shrink-0 px-8 pt-8 pb-6" style={{ borderBottom: `1.5px solid ${D_BORDER}`, background: DARK_SURF }}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#1B4FD8' }}>
            <Crown size={15} className="text-amber-400" strokeWidth={1.8} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: T_PRI }}>Antigravity</p>
            <p className="text-xs" style={{ color: T_SEC }}>Luxury Travel Co.</p>
          </div>
        </div>
        <h1 className="text-3xl font-bold leading-tight mb-1" style={{ color: T_PRI }}>
          Your Adriatic<br />Journey
        </h1>
        <p className="text-sm" style={{ color: T_SEC }}>
          {tripDays} curated days · {routeCitiesOrdered.length} cities
        </p>
        {selectedVibes.length > 0 && (
          <div className="flex gap-2 mt-3 flex-wrap">
            {selectedVibes.map((vibeId) => {
              const vibe = VIBES.find((v) => v.id === vibeId);
              if (!vibe) return null;
              return (
                <span key={vibeId} className="text-xs px-3 py-1 rounded-full font-semibold"
                  style={{ background: `${vibe.accent}18`, color: vibe.accent, border: `1.5px solid ${vibe.accent}35` }}>
                  {vibe.label}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Route timeline or "click a city" prompt */}
      <div className="flex-1 overflow-y-auto px-8 py-6"
        style={{ background: '#08142A', scrollbarWidth: 'thin', scrollbarColor: '#1E3A5C #08142A' }}>
        {!hasStart ? (
          <motion.div
            className="h-full flex flex-col items-center justify-center text-center gap-4"
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: DARK_CARD, border: `1.5px solid ${D_BORDER}` }}>
              <MousePointer size={24} style={{ color: T_SEC }} strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-base font-bold mb-1" style={{ color: T_PRI }}>Choose your start city</p>
              <p className="text-sm" style={{ color: T_SEC }}>
                Click any city on the map to begin your {tripDays}-day journey from there
              </p>
            </div>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={startCityId}
              initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.3 }}>
              {routeCitiesOrdered.map((city, i) => (
                <div key={city.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <motion.div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                      style={{ background: city.color, boxShadow: `0 4px 16px ${city.color}55` }}
                      initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: i * 0.07 + 0.1, type: 'spring', stiffness: 400, damping: 20 }}
                    >
                      {i + 1}
                    </motion.div>
                    {i < routeCitiesOrdered.length - 1 && (
                      <div className="w-0.5 flex-1 my-1.5" style={{
                        background: `linear-gradient(to bottom, ${city.color}70, ${routeCitiesOrdered[i + 1].color}70)`,
                        minHeight: 28,
                      }} />
                    )}
                  </div>
                  <motion.div className="pb-5 flex-1 min-w-0"
                    initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 + 0.15 }}>
                    <div className="flex items-baseline gap-2 flex-wrap mb-0.5">
                      <p className="text-base font-bold" style={{ color: T_PRI }}>{city.name}</p>
                      <p className="text-xs" style={{ color: T_SEC }}>{city.country}</p>
                      {i === 0 && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                          style={{ background: `${city.color}25`, color: city.color }}>Start</span>
                      )}
                    </div>
                    <p className="text-sm italic leading-snug" style={{ color: T_SEC }}>{city.tagline}</p>
                    <p className="text-xs mt-1 font-semibold" style={{ color: city.color }}>Day {i + 1}</p>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* CTA */}
      <div className="flex-shrink-0 px-8 pb-8 pt-4"
        style={{ borderTop: `1.5px solid ${D_BORDER}`, background: DARK_SURF }}>
        <motion.button
          onClick={hasStart ? onBegin : undefined}
          disabled={!hasStart}
          className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold focus:outline-none overflow-hidden relative transition-all duration-300"
          style={{
            background: hasStart ? 'linear-gradient(135deg, #1B4FD8, #2563EB)' : '#0C1E35',
            boxShadow:  hasStart ? '0 12px 40px rgba(37,99,235,0.45)' : 'none',
            cursor:     hasStart ? 'pointer' : 'not-allowed',
            color:      hasStart ? 'white' : T_MUTED,
          }}
          whileHover={hasStart ? { scale: 1.02, y: -1 } : {}}
          whileTap={hasStart ? { scale: 0.98 } : {}}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
        >
          {hasStart && (
            <motion.div className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)' }}
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />
          )}
          <Navigation size={16} strokeWidth={2} />
          <span className="text-base">{hasStart ? `Begin in ${startCity?.name}` : 'Select a start city'}</span>
          {hasStart && <ChevronRight size={16} strokeWidth={2.5} />}
        </motion.button>
        {hasStart && (
          <p className="text-center text-xs mt-2.5" style={{ color: T_MUTED }}>
            {routeCitiesOrdered.map((c) => c.name).join(' → ')}
          </p>
        )}
      </div>
    </motion.div>
  );
}

// ─── Day Transition Panel (right panel) ──────────────────────────────────────
function DayTransitionPanel({ toCity }) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-8 gap-6"
      style={{ background: '#08142A' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <p className="text-xs uppercase tracking-[0.3em]" style={{ color: T_SEC }}>Traveling to</p>
      <motion.div
        className="w-24 h-24 rounded-3xl flex items-center justify-center text-white text-4xl font-bold"
        style={{ background: toCity?.color, boxShadow: `0 16px 48px ${toCity?.color}60` }}
        initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      >
        {toCity?.name?.charAt(0)}
      </motion.div>
      <div className="text-center">
        <h2 className="text-3xl font-bold" style={{ color: T_PRI }}>{toCity?.name}</h2>
        <p className="text-sm mt-1" style={{ color: T_SEC }}>{toCity?.country}</p>
        <p className="text-sm mt-2 italic" style={{ color: T_MUTED }}>{toCity?.tagline}</p>
      </div>
      <div className="flex gap-3">
        {[0, 1, 2].map((i) => (
          <motion.div key={i} className="w-3 h-3 rounded-full"
            style={{ background: toCity?.color }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.3, 0.8] }}
            transition={{ duration: 1.2, delay: i * 0.22, repeat: Infinity }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ─── Journey Complete Panel (right panel, step 3) ────────────────────────────
function JourneyCompletePanel({ completedDays, selectedVibes }) {
  const [email, setEmail] = useState('');

  const totalActivities = completedDays.reduce((sum, d) => {
    const uniq = new Set(Object.values(d.slots).filter(Boolean).map((a) => a.id));
    return sum + uniq.size;
  }, 0);
  const totalAddons = completedDays.reduce((sum, d) =>
    sum + Object.values(d.addons).flatMap(Object.values).filter(Boolean).length, 0);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="flex-shrink-0 px-7 pt-7 pb-5"
        style={{ borderBottom: `1.5px solid ${D_BORDER}`, background: DARK_SURF }}>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#16A34A' }}>
            <Check size={13} className="text-white" strokeWidth={2.5} />
          </div>
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: '#4ADE80', fontSize: '0.58rem' }}>
            Journey Complete
          </p>
        </div>
        <h2 className="text-xl font-bold leading-tight mb-1" style={{ color: T_PRI }}>Your Adriatic Adventure</h2>
        <p className="text-xs leading-relaxed" style={{ color: T_SEC }}>
          {completedDays.map((d) => d.cityName).join(' → ')}
        </p>
        <div className="flex gap-2 mt-4">
          {[
            { val: completedDays.length, label: 'Days' },
            { val: totalActivities,      label: 'Activities' },
            { val: totalAddons,          label: 'Add-ons' },
          ].map(({ val, label }) => (
            <div key={label} className="flex-1 text-center py-2.5 rounded-xl"
              style={{ background: DARK_CARD, border: `1.5px solid ${D_BORDER}` }}>
              <p className="text-lg font-bold" style={{ color: T_PRI }}>{val}</p>
              <p className="text-xs" style={{ color: T_SEC }}>{label}</p>
            </div>
          ))}
        </div>
        {selectedVibes.length > 0 && (
          <div className="flex gap-2 mt-3 flex-wrap">
            {selectedVibes.map((vibeId) => {
              const vibe = VIBES.find((v) => v.id === vibeId);
              if (!vibe) return null;
              return (
                <span key={vibeId} className="text-xs px-2.5 py-1 rounded-full font-semibold"
                  style={{ background: `${vibe.accent}18`, color: vibe.accent, border: `1.5px solid ${vibe.accent}35` }}>
                  {vibe.label}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Day cards */}
      <div className="flex-1 min-h-0 overflow-y-auto px-6 py-4 flex flex-col gap-3"
        style={{ background: '#08142A', scrollbarWidth: 'thin', scrollbarColor: '#1E3A5C #08142A' }}>
        {completedDays.map((dayRecord, i) => {
          const city = ROUTE_CITIES.find((c) => c.id === dayRecord.cityId);
          const seenIds = new Set();
          const uniqueActs = Object.values(dayRecord.slots)
            .filter(Boolean)
            .filter((a) => seenIds.has(a.id) ? false : seenIds.add(a.id));
          const addonsCount = Object.values(dayRecord.addons)
            .flatMap((v) => Object.values(v)).filter(Boolean).length;

          return (
            <motion.div key={dayRecord.day} className="rounded-2xl overflow-hidden"
              style={{ background: DARK_CARD, border: `1.5px solid ${D_BORDER}`, boxShadow: '0 2px 12px rgba(0,0,0,0.3)' }}
              initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 + 0.1 }}>
              <div className="h-1" style={{ background: city?.color }} />
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: city?.color, fontSize: '0.56rem' }}>
                      Day {dayRecord.day}
                    </p>
                    <p className="text-base font-bold leading-tight" style={{ color: T_PRI }}>{dayRecord.cityName}</p>
                    <p className="text-xs" style={{ color: T_MUTED }}>{city?.country}</p>
                  </div>
                  <CheckCircle2 size={16} style={{ color: '#4ADE80' }} strokeWidth={2} />
                </div>
                {uniqueActs.length > 0 ? (
                  <div className="flex flex-col gap-1 mt-1">
                    {uniqueActs.map((act) => (
                      <div key={act.id} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: city?.color }} />
                        <p className="text-sm leading-tight" style={{ color: T_SEC }}>{act.name}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm italic mt-1" style={{ color: T_MUTED }}>Free exploration day</p>
                )}
                {addonsCount > 0 && (
                  <div className="mt-2 flex items-center gap-1.5">
                    <Sparkles size={11} style={{ color: '#38BDF8' }} />
                    <span className="text-xs font-medium" style={{ color: '#38BDF8' }}>
                      {addonsCount} enhancement{addonsCount !== 1 ? 's' : ''} included
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Email + CTA */}
      <div className="flex-shrink-0 px-7 pb-7 pt-5 flex flex-col gap-3"
        style={{ borderTop: `1.5px solid ${D_BORDER}`, background: DARK_SURF }}>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] mb-2"
            style={{ color: T_MUTED, fontSize: '0.58rem' }}>
            Send my itinerary
          </p>
          <div className="relative">
            <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: T_MUTED }} strokeWidth={1.8} />
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full pl-9 pr-4 py-3 rounded-2xl text-sm focus:outline-none transition-all duration-200"
              style={{
                background: DARK_CARD,
                border:     email ? `1.5px solid #2563EB` : `1.5px solid ${D_BORDER2}`,
                color:      T_PRI,
                boxShadow:  email ? '0 0 0 3px rgba(37,99,235,0.15)' : 'none',
              }}
            />
          </div>
          <p className="text-xs mt-1.5" style={{ color: T_MUTED }}>
            We'll send your complete {completedDays.length}-day plan.
          </p>
        </div>
        <motion.button
          className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-white cursor-pointer focus:outline-none overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg, #1B4FD8, #2563EB)', boxShadow: '0 8px 32px rgba(37,99,235,0.4)' }}
          whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }}
        >
          <motion.div className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(255,215,0,0.18) 50%, transparent 65%)' }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
          />
          <Crown size={15} className="text-amber-400" strokeWidth={1.8} />
          <span>Book This Journey</span>
          <Sparkles size={13} className="text-amber-300" strokeWidth={1.8} />
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Choose Next City Panel ───────────────────────────────────────────────────
function ChooseNextCityPanel({ currentDay, totalDays, suggestedNextCity, completedDays, onConfirm }) {
  const visitedIds = new Set(completedDays.map((d) => d.cityId));
  const [selectedId, setSelectedId] = useState(suggestedNextCity?.id || null);
  const selectedCity = ROUTE_CITIES.find((c) => c.id === selectedId);
  const availableCities = ROUTE_CITIES.filter((c) => !visitedIds.has(c.id));

  return (
    <motion.div
      className="absolute inset-0 flex flex-col"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="flex-shrink-0 px-8 pt-8 pb-6"
        style={{ borderBottom: `1.5px solid ${D_BORDER}`, background: DARK_SURF }}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#1B4FD8' }}>
            <Navigation size={15} className="text-white" strokeWidth={1.8} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: T_PRI }}>Next Stop</p>
            <p className="text-xs" style={{ color: T_SEC }}>Day {currentDay + 1} of {totalDays}</p>
          </div>
        </div>
        <h2 className="text-2xl font-bold leading-tight" style={{ color: T_PRI }}>Where to next?</h2>
        <p className="text-sm mt-1" style={{ color: T_SEC }}>
          We suggest {suggestedNextCity?.name} — or pick any city below
        </p>
      </div>

      {/* City list */}
      <div className="flex-1 min-h-0 overflow-y-auto px-6 py-5"
        style={{ background: '#08142A', scrollbarWidth: 'thin', scrollbarColor: '#1E3A5C #08142A' }}>
        <div className="flex flex-col gap-3">
          {availableCities.map((city) => {
            const isSuggested = city.id === suggestedNextCity?.id;
            const isSelected  = city.id === selectedId;
            return (
              <motion.button
                key={city.id}
                onClick={() => setSelectedId(city.id)}
                className="relative w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-left cursor-pointer focus:outline-none"
                style={{
                  background: isSelected ? `${city.color}18` : DARK_CARD,
                  border:     isSelected ? `2px solid ${city.color}` : `1.5px solid ${D_BORDER}`,
                  boxShadow:  isSelected ? `0 4px 20px ${city.color}30` : '0 1px 4px rgba(0,0,0,0.3)',
                }}
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.15 }}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: city.color, boxShadow: `0 4px 12px ${city.color}50` }}>
                  {city.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-base" style={{ color: T_PRI }}>{city.name}</p>
                    {isSuggested && (
                      <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                        style={{ background: '#2A1F00', color: '#FCD34D', border: '1px solid #D97706' }}>
                        Suggested
                      </span>
                    )}
                  </div>
                  <p className="text-xs" style={{ color: T_SEC }}>{city.country}</p>
                  <p className="text-xs italic mt-0.5 leading-snug" style={{ color: T_MUTED }}>{city.tagline}</p>
                </div>
                <div className="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200"
                  style={{
                    background:  isSelected ? city.color : 'transparent',
                    borderColor: isSelected ? city.color : D_BORDER2,
                  }}>
                  {isSelected && <Check size={12} className="text-white" strokeWidth={2.5} />}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="flex-shrink-0 px-8 pb-8 pt-4"
        style={{ borderTop: `1.5px solid ${D_BORDER}`, background: DARK_SURF }}>
        <motion.button
          onClick={() => selectedId && onConfirm(selectedId)}
          disabled={!selectedId}
          className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-white focus:outline-none overflow-hidden relative"
          style={{
            background: selectedCity ? `linear-gradient(135deg, ${selectedCity.color}, ${selectedCity.color}cc)` : '#0C1E35',
            boxShadow:  selectedCity ? `0 12px 40px ${selectedCity.color}50` : 'none',
            cursor:     selectedId ? 'pointer' : 'not-allowed',
            color:      selectedId ? 'white' : T_MUTED,
          }}
          whileHover={selectedId ? { scale: 1.02, y: -1 } : {}}
          whileTap={selectedId ? { scale: 0.98 } : {}}
        >
          {selectedCity && (
            <motion.div className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.15) 50%, transparent 65%)' }}
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />
          )}
          <Navigation size={16} strokeWidth={2} />
          <span>{selectedCity ? `Continue to ${selectedCity.name}` : 'Select a city'}</span>
          {selectedCity && <ChevronRight size={16} strokeWidth={2.5} />}
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Trip Dashboard Overlay (floating over map during active day planning) ────
function TripDashboardOverlay({ currentDay, totalDays, currentRouteCity, userRoute, completedDays, currentDaySlots }) {
  const todayActs = Object.values(currentDaySlots || {}).filter(Boolean);
  const seenIds = new Set();
  const uniqueToday = todayActs.filter((a) => seenIds.has(a.id) ? false : seenIds.add(a.id));

  return (
    <motion.div
      className="absolute inset-x-0 top-0 pointer-events-none z-10"
      style={{
        background: 'linear-gradient(to bottom, rgba(4,11,22,0.98) 0%, rgba(4,11,22,0.97) 86%, rgba(4,11,22,0) 100%)',
        paddingBottom: 80,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Day circles — 80% width centered so circles are ~20% smaller */}
      <div className="flex justify-center pt-7 pb-4">
      <div className="grid grid-cols-7 gap-3" style={{ width: '80%' }}>
        {Array.from({ length: 7 }, (_, idx) => {
          const cityId    = userRoute[idx];
          const city      = cityId ? ROUTE_CITIES.find((c) => c.id === cityId) : null;
          const dayNum    = idx + 1;
          const isDone    = !!city && completedDays.some((d) => d.day === dayNum);
          const isCurrent = !!city && dayNum === currentDay;
          const hasCity   = !!city;
          return (
            <div key={idx} className="flex flex-col items-center gap-2">
              <div
                className="w-full aspect-square rounded-full flex items-center justify-center font-bold relative"
                style={{
                  background:  !hasCity ? 'rgba(255,255,255,0.02)' : isDone ? city.color : isCurrent ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)',
                  border:      !hasCity ? '1.5px dashed rgba(255,255,255,0.08)' : isCurrent ? `2.5px solid ${city.color}` : isDone ? 'none' : '2px solid rgba(255,255,255,0.13)',
                  color:       isDone ? 'white' : isCurrent ? city?.color : T_MUTED,
                  boxShadow:   isCurrent ? `0 0 0 8px ${city?.color}18, 0 6px 32px ${city?.color}45` : 'none',
                  fontSize:    'clamp(1rem, 2vw, 1.6rem)',
                }}
              >
                {hasCity && (isDone ? <Check size={28} strokeWidth={2.5} /> : dayNum)}
                {isCurrent && (
                  <div className="absolute inset-0 rounded-full glow-pulse"
                    style={{ border: `2.5px solid ${city?.color}50` }} />
                )}
              </div>
              <p
                className="text-center font-medium truncate w-full"
                style={{
                  fontSize:   'clamp(0.6rem, 1.1vw, 0.8rem)',
                  color:      hasCity ? (isCurrent ? T_PRI : isDone ? T_SEC : T_MUTED) : 'transparent',
                  fontWeight: isCurrent ? 700 : 400,
                }}
              >
                {city?.name || '·'}
              </p>
            </div>
          );
        })}
      </div>
      </div>

      {/* Divider */}
      <div className="mx-4 mb-4" style={{ height: '1px', background: D_BORDER }} />

      {/* Three-column info section */}
      <div className="flex gap-4 px-4" style={{ alignItems: 'flex-start' }}>

        {/* Col 1 — City description */}
        <div style={{ flex: '0 0 30%', maxWidth: '30%' }}>
          <p className="font-bold uppercase tracking-[0.22em] mb-1"
            style={{ color: T_MUTED, fontSize: '0.54rem' }}>
            Day {currentDay} of {totalDays}
          </p>
          <h2 className="font-bold leading-none mb-1" style={{ color: T_PRI, fontSize: 'clamp(1.1rem, 2vw, 1.6rem)' }}>
            {currentRouteCity?.name}
          </h2>
          <p className="mb-3" style={{ color: T_SEC, fontSize: '0.72rem' }}>
            {currentRouteCity?.country} · {currentRouteCity?.tagline}
          </p>
          <p style={{ color: T_MUTED, fontSize: '0.68rem', lineHeight: 1.7, display: '-webkit-box', WebkitLineClamp: 5, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {currentRouteCity?.description}
          </p>
        </div>

        {/* Col 2 — Photo gallery placeholders */}
        <div style={{ flex: '0 0 38%', maxWidth: '38%' }}>
          <p className="font-bold uppercase tracking-[0.22em] mb-3"
            style={{ color: T_MUTED, fontSize: '0.54rem' }}>
            Gallery
          </p>
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 3 }, (_, i) => (
              <div
                key={i}
                className="rounded-lg flex items-center justify-center"
                style={{
                  aspectRatio: '4/3',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px dashed rgba(255,255,255,0.10)',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                  style={{ color: T_MUTED, opacity: 0.35 }}>
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="9" cy="9" r="2"/>
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* Col 3 — Today's Plan + Special Notes */}
        <div style={{ flex: '0 0 28%', maxWidth: '28%' }}>

          {/* Today's Plan */}
          <div className="mb-4">
            <p className="font-bold uppercase tracking-[0.18em] mb-2"
              style={{ color: T_MUTED, fontSize: '0.54rem' }}>
              Today's Plan
            </p>
            {uniqueToday.length === 0 ? (
              <p className="italic" style={{ color: T_MUTED, fontSize: '0.7rem' }}>
                Pick activities on the right →
              </p>
            ) : (
              <div className="flex flex-col gap-1.5">
                <AnimatePresence>
                  {uniqueToday.map((act) => (
                    <motion.div
                      key={act.id}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)' }}
                      initial={{ opacity: 0, x: 12, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    >
                      <Check size={10} style={{ color: '#4ADE80', flexShrink: 0 }} strokeWidth={2.5} />
                      <span style={{ color: T_PRI, fontSize: '0.68rem' }}>{act.name}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Special Notes */}
          <div>
            <p className="font-bold uppercase tracking-[0.18em] mb-2"
              style={{ color: T_MUTED, fontSize: '0.54rem' }}>
              Special Notes
            </p>
            <div className="flex flex-col gap-1.5">
              {(currentRouteCity?.notes || []).map((note, i) => (
                <div key={i} className="flex gap-2 items-start px-2.5 py-2 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${currentRouteCity?.color}22` }}>
                  <span style={{ color: currentRouteCity?.color, fontSize: '0.55rem', lineHeight: 1.8, flexShrink: 0 }}>★</span>
                  <span style={{ color: T_SEC, fontSize: '0.67rem', lineHeight: 1.55 }}>{note}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}

// ─── MapView ──────────────────────────────────────────────────────────────────
export default function MapView() {
  const {
    step,
    selectedVibes,
    currentDay, currentRouteCity,
    completedDays,
    dayTransitioning, clearDayTransition,
    startCityId, setStartCityId,
    routeCitiesOrdered,
    userRoute,
    tripDays,
    totalDays,
    choosingNextCity,
    confirmNextCity,
    suggestedNextCity,
    beginJourney,
    currentDaySlots,
  } = useJourney();

  const mapRef   = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const routeGeoJSON = useMemo(
    () => buildRouteGeoJSON(userRoute, completedDays.length),
    [userRoute, completedDays.length]
  );

  // Fly on step change
  useEffect(() => {
    if (!mapLoaded) return;
    if (step === 2 && currentRouteCity) {
      mapRef.current?.flyTo({ center: currentRouteCity.coords, zoom: currentRouteCity.zoom || 12.5, duration: 2200, essential: true, pitch: 38, bearing: -12 });
    }
    if (step === 3) {
      mapRef.current?.flyTo({ center: [15.8, 44.2], zoom: 5.8, duration: 2400, essential: true, pitch: 15, bearing: 0 });
    }
  }, [step, mapLoaded]);

  // Fly on day transition
  useEffect(() => {
    if (!mapLoaded || !dayTransitioning || step !== 2) return;
    const target = currentRouteCity;
    if (!target) return;
    mapRef.current?.flyTo({ center: target.coords, zoom: target.zoom || 12.5, duration: 2300, essential: true, pitch: 38, bearing: -12 });
    const t = setTimeout(() => clearDayTransition(), 2600);
    return () => clearTimeout(t);
  }, [dayTransitioning, mapLoaded]);

  // City click: step 1 sets start; choosingNextCity previews on map
  const handleCityClick = useCallback((city) => {
    if (step === 1) {
      setStartCityId(city.id);
      mapRef.current?.flyTo({ center: city.coords, zoom: 9, duration: 1400, essential: true, pitch: 20, bearing: 0 });
    } else if (choosingNextCity) {
      // Just fly to preview — panel manages the selected state
      mapRef.current?.flyTo({ center: city.coords, zoom: 9, duration: 1200, essential: true, pitch: 20, bearing: 0 });
    }
  }, [step, choosingNextCity, setStartCityId]);

  const getCityState = useCallback((cityId) => {
    // In step 1 (pick start), highlight chosen start
    if (step === 1) {
      if (cityId === startCityId) return 'start';
      return 'upcoming';
    }
    const isDone    = completedDays.some((d) => d.cityId === cityId);
    const isCurrent = step === 2 && currentRouteCity?.id === cityId;
    if (isDone)    return 'done';
    if (isCurrent) return 'current';
    return 'upcoming';
  }, [completedDays, step, currentRouteCity, startCityId]);

  const handleBegin = useCallback(() => {
    const city = ROUTE_CITIES.find((c) => c.id === startCityId) || ROUTE_CITIES[0];
    if (mapLoaded) {
      mapRef.current?.flyTo({ center: city.coords, zoom: city.zoom, duration: 2000, essential: true, pitch: 38, bearing: -12 });
    }
    // beginJourney seeds userRoute and sets step 2
    setTimeout(() => beginJourney(), 2200);
  }, [mapLoaded, beginJourney, startCityId]);

  const showRouteLines = (step === 1 && !!startCityId && mapLoaded) || (step >= 2 && mapLoaded);
  const showMarkers    = step >= 1 && mapLoaded;

  // step 1: all 8 cities (clickable to pick start)
  // step 2 choosingNextCity: all 8 cities (so user can pick any)
  // step 2 playing / step 3: only route cities
  const visibleCities = (step === 1 || choosingNextCity) ? ROUTE_CITIES : routeCitiesOrdered;

  return (
    <div className="relative w-full h-full flex">
      {/* ── Left: Map 60% ──────────────────────────────────────────────── */}
      <div className="relative h-full" style={{ width: '60%' }}>
        <MapGL
          ref={mapRef}
          mapboxAccessToken={MAPBOX_TOKEN}
          initialViewState={INITIAL_VIEW}
          style={{ width: '100%', height: '100%' }}
          mapStyle="mapbox://styles/mapbox/streets-v12"
          onLoad={() => setMapLoaded(true)}
          attributionControl={false}
        >
          {showRouteLines && userRoute.length > 0 && (
            <>
              {routeGeoJSON.done.features.length > 0 && (
                <Source id="route-done" type="geojson" data={routeGeoJSON.done}>
                  <Layer {...DONE_GLOW} />
                  <Layer {...DONE_MID} />
                  <Layer {...DONE_CORE} />
                </Source>
              )}
              {routeGeoJSON.upcoming.features.length > 0 && (
                <Source id="route-upcoming" type="geojson" data={routeGeoJSON.upcoming}>
                  <Layer {...UPCOMING_DASH} />
                </Source>
              )}
            </>
          )}
          {showMarkers && visibleCities.map((city) => (
            <CityMarker
              key={city.id}
              city={city}
              state={getCityState(city.id)}
              isStartPick={(step === 1 && city.id !== startCityId) || choosingNextCity}
              onClick={(step === 1 || choosingNextCity) ? () => handleCityClick(city) : undefined}
            />
          ))}
        </MapGL>

        {/* Step badge — hidden during active day planning (overlay shows instead) */}
        {!(step === 2 && !dayTransitioning && !choosingNextCity) && (
          <motion.div
            className="absolute top-5 left-5"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="px-3.5 py-2 rounded-xl text-xs font-semibold"
              style={{ background: 'rgba(15,37,68,0.92)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.75)' }}>
              {step === 1 && (startCityId ? `Starting from ${ROUTE_CITIES.find(c=>c.id===startCityId)?.name}` : 'Click a city to start')}
              {step === 2 && choosingNextCity && 'Choose your next city'}
              {step === 2 && dayTransitioning && `En route → ${currentRouteCity?.name || '...'}`}
              {step === 3 && '★ Route Complete'}
            </div>
          </motion.div>
        )}

        {/* Trip Dashboard Overlay — day circles + city info + live activity selections */}
        <AnimatePresence>
          {step === 2 && !dayTransitioning && !choosingNextCity && (
            <TripDashboardOverlay
              key="trip-overlay"
              currentDay={currentDay}
              totalDays={totalDays}
              currentRouteCity={currentRouteCity}
              userRoute={userRoute}
              completedDays={completedDays}
              currentDaySlots={currentDaySlots}
            />
          )}
        </AnimatePresence>

        {/* Day transition overlay on map */}
        <AnimatePresence>
          {step === 2 && dayTransitioning && (
            <DayTransitionOverlay
              key="transition"
              fromCity={ROUTE_CITIES.find((c) => c.id === userRoute[currentDay - 2]) || routeCitiesOrdered[0]}
              toCity={currentRouteCity}
            />
          )}
        </AnimatePresence>
      </div>

      {/* ── Right Panel 40% ─────────────────────────────────────────────── */}
      <div className="relative h-full overflow-hidden"
        style={{ width: '40%', borderLeft: `1.5px solid ${D_BORDER}`, background: PANEL_BG }}>
        <AnimatePresence mode="wait">
          {(() => {
            if (step === 1)
              return (
                <BeginJourneyPanel
                  key="begin"
                  onBegin={handleBegin}
                  selectedVibes={selectedVibes}
                  startCityId={startCityId}
                  routeCitiesOrdered={routeCitiesOrdered}
                  tripDays={tripDays}
                />
              );
            if (step === 2 && choosingNextCity)
              return (
                <ChooseNextCityPanel
                  key="choose-next"
                  currentDay={currentDay}
                  totalDays={totalDays}
                  suggestedNextCity={suggestedNextCity}
                  completedDays={completedDays}
                  onConfirm={confirmNextCity}
                />
              );
            if (step === 2 && dayTransitioning)
              return <DayTransitionPanel key="transit" toCity={currentRouteCity} />;
            if (step === 2)
              return <TimeBlocker key={`day-${currentDay}`} />;
            if (step === 3)
              return <JourneyCompletePanel key="complete" completedDays={completedDays} selectedVibes={selectedVibes} />;
            return null;
          })()}
        </AnimatePresence>
      </div>
    </div>
  );
}
