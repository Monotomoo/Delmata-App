import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun, Moon, Star, ChevronRight, Clock, Check,
  Sparkles, Users, Wine, Camera, Utensils, Shield,
  MapPin,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';
import { CITY_ACTIVITIES } from '../data/mockData';

// ─── Design tokens ────────────────────────────────────────────────────────────
const NAVY       = '#0F2544';
const DARK_BG    = '#070F1E';       // deepest scrollable bg
const DARK_SURF  = '#0C1A30';       // headers / footers
const DARK_CARD  = '#0F2040';       // card bg
const D_BORDER   = 'rgba(255,255,255,0.07)';
const D_BORDER2  = 'rgba(255,255,255,0.13)';
const T_PRI      = '#EFF6FF';       // primary text
const T_SEC      = '#7AAAC8';       // secondary text
const T_MUTED    = '#3A5F7A';       // muted text

const SLOT_META = {
  morning: {
    label: 'Morning',
    time: '8:00 – 12:00',
    Icon: Sun,
    color: '#FCD34D',
    bg: '#1C1800',
    headerBg: 'linear-gradient(135deg, #1C1A00, #22200 0)',
    textColor: '#FCD34D',
    borderColor: '#D97706',
    selectedBg: '#1C1800',
  },
  evening: {
    label: 'Evening',
    time: '18:00 – 23:00',
    Icon: Moon,
    color: '#A5B4FC',
    bg: '#0C0B2A',
    headerBg: 'linear-gradient(135deg, #0C0B2A, #110F3A)',
    textColor: '#A5B4FC',
    borderColor: '#6366F1',
    selectedBg: '#0C0B2A',
  },
};

const FULL_DAY_META = {
  label: 'Full Day Experiences',
  time: 'All day · 8:00 – 20:00',
  Icon: Star,
  color: '#FCD34D',
  bg: '#1C1800',
  headerBg: 'linear-gradient(135deg, #1C1800, #2A2000)',
  textColor: '#FCD34D',
  borderColor: '#D97706',
  selectedBg: '#221A00',
};

const ADDON_ICON = (addon) => {
  if (/guide|historian/i.test(addon)) return Users;
  if (/wine|pairing|bottle/i.test(addon)) return Wine;
  if (/photo|camera|gopro/i.test(addon)) return Camera;
  if (/lunch|breakfast|meal|feast|food|brunch|picnic/i.test(addon)) return Utensils;
  return Shield;
};

// ─── Toggle ───────────────────────────────────────────────────────────────────
function Toggle({ enabled, onChange, accentColor = '#6366F1' }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="relative flex-shrink-0 w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none cursor-pointer"
      style={{ background: enabled ? accentColor : '#1E3A5C' }}
      aria-pressed={enabled}
    >
      <div
        className="absolute top-0.5 w-4 h-4 rounded-full shadow-sm toggle-knob"
        style={{ left: enabled ? '1.35rem' : '0.12rem', background: 'white' }}
      />
    </button>
  );
}

// ─── Activity Card ────────────────────────────────────────────────────────────
function ActivityCard({ activity, isSelected, isBlocked, onSelect, addons, onToggleAddon, slotMeta }) {
  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background:  isSelected ? slotMeta.selectedBg : DARK_CARD,
        border:      isSelected ? `2px solid ${slotMeta.borderColor}` : `1.5px solid ${D_BORDER}`,
        opacity:     isBlocked ? 0.4 : 1,
        boxShadow:   isSelected
          ? `0 4px 20px ${slotMeta.borderColor}30, 0 1px 6px rgba(0,0,0,0.3)`
          : '0 1px 4px rgba(0,0,0,0.3)',
      }}
      onClick={() => !isBlocked && onSelect(activity)}
      whileHover={!isBlocked ? { scale: 1.01, y: -1, boxShadow: `0 6px 20px rgba(0,0,0,0.4)` } : {}}
      whileTap={!isBlocked ? { scale: 0.99 } : {}}
      transition={{ duration: 0.18 }}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold leading-snug mb-1" style={{ color: T_PRI }}>
              {activity.name}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: T_SEC }}>
              {activity.desc}
            </p>
          </div>
          <div
            className="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 mt-0.5"
            style={{
              background:  isSelected ? slotMeta.borderColor : 'transparent',
              borderColor: isSelected ? slotMeta.borderColor : D_BORDER2,
            }}
          >
            {isSelected && <Check size={12} className="text-white" strokeWidth={2.5} />}
          </div>
        </div>
      </div>

      {/* Add-ons */}
      <AnimatePresence>
        {isSelected && activity.addons && activity.addons.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-2" style={{ borderTop: `1.5px solid ${slotMeta.borderColor}25` }}>
              <p className="text-xs font-bold uppercase tracking-[0.15em] mb-3"
                style={{ color: slotMeta.color, fontSize: '0.6rem' }}>
                Enhancements
              </p>
              <div className="flex flex-col gap-2.5">
                {activity.addons.map((addon) => {
                  const AddonIcon = ADDON_ICON(addon);
                  const enabled = !!(addons[activity.id]?.[addon]);
                  return (
                    <div key={addon} className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <AddonIcon size={13} style={{ color: slotMeta.color, flexShrink: 0 }} strokeWidth={1.8} />
                        <span className="text-xs" style={{ color: T_SEC }}>{addon}</span>
                      </div>
                      <Toggle enabled={enabled} onChange={() => onToggleAddon(activity.id, addon)} accentColor={slotMeta.borderColor} />
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Slot Section ─────────────────────────────────────────────────────────────
function SlotSection({ slotKey, slotActivity, activities, onSelect, addons, onToggleAddon }) {
  const meta = slotKey === 'fullDay' ? FULL_DAY_META : SLOT_META[slotKey];
  const { Icon } = meta;

  return (
    <div className="rounded-2xl overflow-hidden"
      style={{ border: `1.5px solid ${meta.borderColor}30`, boxShadow: '0 2px 12px rgba(0,0,0,0.25)' }}>
      {/* Section header */}
      <div className="flex items-center gap-3 px-4 py-3.5"
        style={{ background: meta.headerBg, borderBottom: `1.5px solid ${meta.borderColor}25` }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${meta.borderColor}20` }}>
          <Icon size={16} style={{ color: meta.color }} strokeWidth={1.8} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold" style={{ color: meta.textColor }}>{meta.label}</p>
          <p className="text-xs" style={{ color: `${meta.textColor}80` }}>{meta.time}</p>
        </div>
        {slotActivity && (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold"
            style={{ background: `${meta.borderColor}20`, color: meta.color, border: `1px solid ${meta.borderColor}40` }}>
            <Check size={10} strokeWidth={2.5} /> Selected
          </span>
        )}
      </div>

      {/* Activities */}
      <div className="p-3" style={{ background: DARK_BG }}>
        {activities.length === 0 ? (
          <div className="px-4 py-4 text-sm text-center" style={{ color: T_MUTED }}>
            No activities for your vibes in this slot
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {activities.map((act) => (
              <ActivityCard
                key={act.id}
                activity={act}
                isSelected={slotActivity?.id === act.id}
                isBlocked={false}
                onSelect={onSelect}
                addons={addons}
                onToggleAddon={onToggleAddon}
                slotMeta={meta}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


// ─── TimeBlocker ──────────────────────────────────────────────────────────────
export default function TimeBlocker() {
  const {
    selectedVibes,
    currentDay,
    currentRouteCity,
    advanceDay,
    totalDays,
    setCurrentDaySlots,
  } = useJourney();

  const [slots,  setSlots]  = useState({ morning: null, evening: null });
  const [addons, setAddons] = useState({});

  // Sync live selections to context so the map overlay can read them
  useEffect(() => { setCurrentDaySlots(slots); }, [slots]);
  useEffect(() => () => setCurrentDaySlots({ morning: null, evening: null }), []);

  // ── Activities ──────────────────────────────────────────────────────────
  const cityActivities = CITY_ACTIVITIES[currentRouteCity?.id] || {};

  const fullDayActivities = useMemo(() => {
    const seen = new Set();
    return Object.values(cityActivities)
      .flat()
      .filter((act) => {
        if (!act.fullDay) return false;
        if (seen.has(act.id)) return false;
        seen.add(act.id);
        return true;
      });
  }, [currentRouteCity?.id]);

  const vibeActivities = useMemo(() => {
    const seen = new Set();
    return selectedVibes
      .flatMap((vibeId) => cityActivities[vibeId] || [])
      .filter((act) => {
        if (seen.has(act.id)) return false;
        seen.add(act.id);
        return true;
      });
  }, [selectedVibes, currentRouteCity?.id]);

  const morningActivities = vibeActivities.filter((a) => a.slot === 'morning' && !a.fullDay);
  const eveningActivities = vibeActivities.filter((a) => a.slot === 'evening');

  // ── Handlers ────────────────────────────────────────────────────────────
  const handleSelectActivity = (activity) => {
    setSlots((prev) => {
      const isDeselecting =
        prev[activity.slot]?.id === activity.id ||
        (activity.fullDay && prev.morning?.id === activity.id);
      if (isDeselecting) {
        return activity.fullDay ? { ...prev, morning: null } : { ...prev, [activity.slot]: null };
      }
      return activity.fullDay ? { ...prev, morning: activity } : { ...prev, [activity.slot]: activity };
    });
  };

  const handleToggleAddon = (activityId, addonName) => {
    setAddons((prev) => ({
      ...prev,
      [activityId]: { ...prev[activityId], [addonName]: !prev[activityId]?.[addonName] },
    }));
  };

  const handleNextDay = () => advanceDay({ slots, addons });

  // ── Derived ─────────────────────────────────────────────────────────────
  const uniquePlanned = [...new Map(
    Object.values(slots).filter(Boolean).map((a) => [a.id, a])
  ).values()];

  const totalAddons = Object.values(addons)
    .flatMap((v) => Object.values(v))
    .filter(Boolean).length;

  const isLastDay = currentDay >= totalDays;
  const nextLabel = isLastDay ? 'Complete Journey' : 'Choose Next City';
  const selectedFullDay = slots.morning?.fullDay ? slots.morning : null;

  return (
    <motion.div
      className="absolute inset-0 flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* ── Scrollable body ─────────────────────────────────────────────── */}
      <div className="flex-1 min-h-0 overflow-y-auto"
        style={{ background: DARK_BG, scrollbarWidth: 'thin', scrollbarColor: '#1E3A5C #070F1E' }}>

        {/* Plan summary bar */}
        <div className="mx-5 mt-4 flex items-center gap-2 px-4 py-3 rounded-xl"
          style={{ background: DARK_CARD, border: `1.5px solid ${D_BORDER}` }}>
          <Clock size={13} style={{ color: T_MUTED }} strokeWidth={1.8} />
          <span className="text-xs flex-1" style={{ color: T_SEC }}>
            {uniquePlanned.length === 0
              ? 'No activities selected yet'
              : `${uniquePlanned.length} activit${uniquePlanned.length !== 1 ? 'ies' : 'y'} planned`}
            {totalAddons > 0 && ` · ${totalAddons} enhancement${totalAddons !== 1 ? 's' : ''}`}
          </span>
          <div className="flex gap-1.5">
            {Object.entries(SLOT_META).map(([key, meta]) => (
              <div key={key} className="w-2 h-2 rounded-full transition-all duration-300"
                style={{ background: slots[key] ? meta.borderColor : '#1E3A5C' }} />
            ))}
          </div>
        </div>


        {/* Slot sections */}
        <div className="px-5 pt-4 pb-2 flex flex-col gap-4">
          {fullDayActivities.length > 0 && (
            <SlotSection
              slotKey="fullDay"
              slotActivity={selectedFullDay}
              activities={fullDayActivities}
              onSelect={handleSelectActivity}
              addons={addons}
              onToggleAddon={handleToggleAddon}
            />
          )}
          {morningActivities.length > 0 && (
            <SlotSection
              slotKey="morning"
              slotActivity={!slots.morning?.fullDay ? slots.morning : null}
              activities={morningActivities}
              onSelect={handleSelectActivity}
              addons={addons}
              onToggleAddon={handleToggleAddon}
            />
          )}
          {eveningActivities.length > 0 && (
            <SlotSection
              slotKey="evening"
              slotActivity={slots.evening}
              activities={eveningActivities}
              onSelect={handleSelectActivity}
              addons={addons}
              onToggleAddon={handleToggleAddon}
            />
          )}
        </div>

        {/* Footer CTA */}
        <div className="px-6 pt-4 pb-8 flex flex-col gap-3"
          style={{ borderTop: `1.5px solid ${D_BORDER}`, marginTop: '8px', background: DARK_SURF }}>

          <AnimatePresence>
            {totalAddons > 0 && (
              <motion.div
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
                style={{ background: '#0A2240', border: '1.5px solid #1A4A7A' }}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Sparkles size={12} style={{ color: '#38BDF8' }} />
                <span className="text-xs font-semibold" style={{ color: '#7DD3F8' }}>
                  {totalAddons} enhancement{totalAddons !== 1 ? 's' : ''} added to Day {currentDay}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            onClick={handleNextDay}
            className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-white cursor-pointer focus:outline-none overflow-hidden relative"
            style={{
              background: isLastDay
                ? 'linear-gradient(135deg, #7C3AED, #4F46E5)'
                : 'linear-gradient(135deg, #1B4FD8, #2563EB)',
              boxShadow: isLastDay
                ? '0 8px 32px #7C3AED55'
                : '0 8px 32px rgba(37,99,235,0.4)',
            }}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)' }}
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
            />
            <MapPin size={15} strokeWidth={2} />
            <span className="text-sm">{nextLabel}</span>
            <ChevronRight size={15} strokeWidth={2.5} />
          </motion.button>

          <p className="text-center text-xs" style={{ color: T_MUTED }}>
            {isLastDay
              ? `Complete your ${totalDays}-day Adriatic journey`
              : `Pick where to go on Day ${currentDay + 1}`}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
