import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useJourney } from './context/JourneyContext';
import { VIBES } from './data/mockData';
import VibeSelect from './components/VibeSelect';
import MapView from './components/MapView';

function getBackground(selectedVibes) {
  if (selectedVibes.length === 0)
    return 'linear-gradient(135deg, #07070f 0%, #0d0d1a 100%)';
  const v1 = VIBES.find((v) => v.id === selectedVibes[0]);
  if (selectedVibes.length === 1)
    return `linear-gradient(135deg, ${v1.c1} 0%, ${v1.c2} 100%)`;
  const v2 = VIBES.find((v) => v.id === selectedVibes[1]);
  return `linear-gradient(135deg, ${v1.c1} 0%, ${v2.c2} 100%)`;
}

export default function App() {
  const { step, selectedVibes } = useJourney();

  const bgStyle = useMemo(() => ({
    background: getBackground(selectedVibes),
    transition: 'background 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
  }), [selectedVibes]);

  return (
    <div
      className="relative w-screen h-screen overflow-hidden font-sans"
      style={step === 0 ? bgStyle : { background: '#07070f' }}
    >
      <AnimatePresence mode="wait">
        {step === 0 ? (
          <motion.div
            key="vibe-phase"
            className="absolute inset-0"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
          >
            <VibeSelect bgStyle={bgStyle} />
          </motion.div>
        ) : (
          <motion.div
            key="map-phase"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.8 } }}
          >
            <MapView />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
