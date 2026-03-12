import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Landmark,
  UtensilsCrossed,
  TreePine,
  Music2,
  Wind,
  Mountain,
  Anchor,
  Palette,
  ChevronRight,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';
import { VIBES } from '../data/mockData';

const ICON_MAP = {
  Landmark,
  UtensilsCrossed,
  TreePine,
  Music2,
  Wind,
  Mountain,
  Anchor,
  Palette,
};

const DURATION_OPTIONS = [
  { days: 3, label: '3 Days',  sublabel: 'Quick Escape',    desc: '4 cities',  cities: 4 },
  { days: 5, label: '5 Days',  sublabel: 'Classic Tour',    desc: '6 cities',  cities: 6 },
  { days: 7, label: '7 Days',  sublabel: 'Grand Journey',   desc: '8 cities',  cities: 8 },
];

function VibeCard({ vibe, isSelected, isDisabled, isMerging, onClick }) {
  const Icon = ICON_MAP[vibe.icon] || Sparkles;

  return (
    <motion.button
      layout
      layoutId={`vibe-card-${vibe.id}`}
      onClick={onClick}
      disabled={isDisabled}
      className="relative flex flex-col items-center justify-center gap-3 rounded-2xl border cursor-pointer select-none focus:outline-none"
      style={{
        background: isSelected
          ? `linear-gradient(135deg, ${vibe.c1}, ${vibe.c2})`
          : 'rgba(255,255,255,0.04)',
        borderColor: isSelected ? vibe.accent : 'rgba(255,255,255,0.1)',
        boxShadow: isSelected
          ? `0 0 0 1px ${vibe.border}, 0 8px 32px ${vibe.glow}, inset 0 1px 0 rgba(255,255,255,0.1)`
          : '0 2px 8px rgba(0,0,0,0.4)',
        padding: isMerging ? '2.5rem 3rem' : '1.75rem 1.25rem',
        minWidth: isMerging ? 180 : 'auto',
        minHeight: isMerging ? 180 : 'auto',
      }}
      whileHover={!isDisabled && !isMerging ? { scale: 1.04, y: -2 } : {}}
      whileTap={!isDisabled && !isMerging ? { scale: 0.97 } : {}}
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{
        opacity: isDisabled && !isSelected ? 0.35 : 1,
        scale: isSelected && isMerging ? 1.08 : 1,
        y: 0,
        filter: isDisabled && !isSelected ? 'saturate(0)' : 'saturate(1)',
      }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.35 } }}
      transition={{
        layout: { type: 'spring', stiffness: 280, damping: 30 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.4 },
      }}
    >
      {/* Glow ring when selected */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: `inset 0 0 20px ${vibe.glow}` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />
      )}

      {/* Icon */}
      <div
        className="relative flex items-center justify-center w-12 h-12 rounded-xl"
        style={{
          background: isSelected ? `rgba(255,255,255,0.12)` : 'rgba(255,255,255,0.07)',
        }}
      >
        <Icon
          size={isMerging ? 28 : 22}
          style={{ color: isSelected ? vibe.accent : 'rgba(255,255,255,0.6)' }}
          strokeWidth={1.5}
        />
        {isSelected && (
          <motion.div
            className="absolute inset-0 rounded-xl"
            style={{ background: vibe.glow }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}
      </div>

      {/* Label */}
      <span
        className="text-sm font-medium tracking-wide text-center leading-tight"
        style={{
          color: isSelected ? '#ffffff' : 'rgba(255,255,255,0.55)',
          fontSize: isMerging ? '0.95rem' : '0.8rem',
        }}
      >
        {vibe.label}
      </span>

      {/* Selected check */}
      {isSelected && (
        <motion.div
          className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full flex items-center justify-center"
          style={{ background: vibe.accent }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      )}
    </motion.button>
  );
}

function DurationCard({ option, isSelected, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      className="relative flex flex-col items-center justify-center gap-2 rounded-2xl border cursor-pointer select-none focus:outline-none px-6 py-5"
      style={{
        background: isSelected ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.05)',
        borderColor: isSelected ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.12)',
        boxShadow: isSelected
          ? '0 0 0 1px rgba(255,255,255,0.25), 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.12)'
          : '0 2px 8px rgba(0,0,0,0.3)',
        minWidth: 110,
      }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.25 }}
    >
      <Calendar size={18} style={{ color: isSelected ? '#ffffff' : 'rgba(255,255,255,0.45)' }} strokeWidth={1.5} />
      <span
        className="text-2xl font-bold leading-none"
        style={{ color: isSelected ? '#ffffff' : 'rgba(255,255,255,0.7)' }}
      >
        {option.days}
      </span>
      <span
        className="text-xs font-semibold uppercase tracking-wider leading-none"
        style={{ color: isSelected ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)' }}
      >
        days
      </span>
      <span
        className="text-xs font-medium mt-0.5 leading-tight text-center"
        style={{ color: isSelected ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.3)' }}
      >
        {option.sublabel}
      </span>
      {isSelected && (
        <motion.div
          className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.25)' }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <svg width="8" height="6" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      )}
    </motion.button>
  );
}

export default function VibeSelect({ bgStyle }) {
  const { selectedVibes, toggleVibe, setStep, setTripDays } = useJourney();
  const [merging, setMerging] = useState(false);
  const [showDurationPicker, setShowDurationPicker] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(null);

  // Trigger merge when 2 vibes selected, then show duration picker
  useEffect(() => {
    if (selectedVibes.length === 2 && !merging) {
      const t1 = setTimeout(() => setMerging(true), 400);
      const t2 = setTimeout(() => setShowDurationPicker(true), 1800);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [selectedVibes.length]);

  const visibleVibes = useMemo(
    () => (merging ? VIBES.filter((v) => selectedVibes.includes(v.id)) : VIBES),
    [merging, selectedVibes]
  );

  const canSelect = !merging && selectedVibes.length < 2;

  const handleDurationSelect = (days) => {
    setSelectedDuration(days);
    setTripDays(days);
    setTimeout(() => setStep(1), 400);
  };

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center px-6"
      style={bgStyle}
    >
      {/* Ambient noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.4\'/%3E%3C/svg%3E")',
          backgroundSize: '180px',
        }}
      />

      {/* Header — vibe selection */}
      <AnimatePresence>
        {!merging && (
          <motion.div
            className="relative z-10 text-center mb-10"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.3 } }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-3">
              Travel Journey Builder
            </p>
            <h1 className="text-3xl md:text-4xl font-light text-white mb-2 leading-tight">
              What's your{' '}
              <span className="font-semibold">travel vibe?</span>
            </h1>
            <p className="text-sm text-white/45 font-light">
              Choose up to 2 moods — we'll craft your journey around them
            </p>

            {/* Selection counter */}
            <div className="flex items-center justify-center gap-2 mt-4">
              {[0, 1].map((i) => (
                <motion.div
                  key={i}
                  className="h-1.5 rounded-full transition-all duration-500"
                  style={{
                    width: selectedVibes[i] ? 24 : 16,
                    background: selectedVibes[i]
                      ? VIBES.find((v) => v.id === selectedVibes[i])?.accent || '#fff'
                      : 'rgba(255,255,255,0.2)',
                  }}
                />
              ))}
              <span className="text-xs text-white/30 ml-1 font-light">
                {selectedVibes.length}/2 selected
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Merging state — show duration picker below merged cards */}
      <AnimatePresence>
        {merging && !showDurationPicker && (
          <motion.div
            className="relative z-10 text-center mb-10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-3">
              Perfect combination
            </p>
            <h2 className="text-2xl md:text-3xl font-light text-white">
              Crafting your{' '}
              <span className="font-semibold">
                {selectedVibes.map((id) => VIBES.find((v) => v.id === id)?.label).join(' × ')}
              </span>{' '}
              journey
            </h2>
            <motion.div
              className="flex items-center justify-center gap-1.5 mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-white/50"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Duration picker headline */}
      <AnimatePresence>
        {showDurationPicker && (
          <motion.div
            className="relative z-10 text-center mb-8"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-3">
              {selectedVibes.map((id) => VIBES.find((v) => v.id === id)?.label).join(' × ')} journey
            </p>
            <h2 className="text-2xl md:text-3xl font-light text-white">
              How long is your{' '}
              <span className="font-semibold">adventure?</span>
            </h2>
            <p className="text-sm text-white/40 font-light mt-2">
              Pick your trip duration
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vibe cards grid / merged center */}
      <motion.div
        layout
        className="relative z-10 w-full max-w-2xl"
        style={{
          display: merging ? 'flex' : 'grid',
          gridTemplateColumns: merging ? undefined : 'repeat(4, 1fr)',
          justifyContent: merging ? 'center' : undefined,
          alignItems: merging ? 'center' : undefined,
          gap: merging ? '2.5rem' : '0.875rem',
        }}
        transition={{ layout: { type: 'spring', stiffness: 240, damping: 28 } }}
      >
        <AnimatePresence>
          {visibleVibes.map((vibe) => (
            <VibeCard
              key={vibe.id}
              vibe={vibe}
              isSelected={selectedVibes.includes(vibe.id)}
              isDisabled={!selectedVibes.includes(vibe.id) && !canSelect}
              isMerging={merging}
              onClick={() => toggleVibe(vibe.id)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Duration picker cards */}
      <AnimatePresence>
        {showDurationPicker && (
          <motion.div
            className="relative z-10 flex gap-4 mt-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {DURATION_OPTIONS.map((option) => (
              <DurationCard
                key={option.days}
                option={option}
                isSelected={selectedDuration === option.days}
                onClick={() => handleDurationSelect(option.days)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Continue hint when 1 selected */}
      <AnimatePresence>
        {selectedVibes.length === 1 && !merging && (
          <motion.p
            className="relative z-10 mt-6 text-xs text-white/35 font-light flex items-center gap-1.5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.4 }}
          >
            Select one more vibe to continue <ChevronRight size={12} />
          </motion.p>
        )}
      </AnimatePresence>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)' }} />
    </div>
  );
}
