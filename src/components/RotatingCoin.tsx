import { motion } from 'motion/react';

export function RotatingCoin() {
  return (
    <motion.div
      className="relative w-64 h-64 md:w-96 md:h-96 opacity-20"
      animate={{ 
        rotateY: 360,
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "linear"
      }}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 shadow-2xl shadow-yellow-500/50 flex items-center justify-center border-8 border-yellow-300">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-300/20 to-transparent flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl md:text-8xl mb-2">🦁</div>
            <div className="text-2xl md:text-3xl text-yellow-900">BABA</div>
            <div className="text-lg md:text-xl text-yellow-800">COIN</div>
          </div>
        </div>
      </div>
      
      {/* Coin edge effect */}
      <div className="absolute inset-0 rounded-full border-4 border-yellow-600/50" style={{ transform: 'translateZ(-10px)' }} />
    </motion.div>
  );
}
