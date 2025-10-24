import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Coins } from 'lucide-react';

interface HeroSectionProps {
  onBuyClick: () => void;
}

export function HeroSection({ onBuyClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Pan-African gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-yellow-800 to-green-900"></div>
      
      {/* Overlay pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center mb-6">
            <Coins className="w-16 h-16 text-yellow-400" />
          </div>
          
          <h1 className="text-6xl md:text-8xl mb-6 text-white" style={{
            textShadow: '3px 3px 6px rgba(0,0,0,0.5)'
          }}>
            BABACOIN
          </h1>
          
          <p className="text-2xl md:text-3xl mb-4 text-yellow-300">
            Honoring the People's President
          </p>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Raila Odinga • Kenya's 2nd Prime Minister • 1945-2025
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button 
              onClick={onBuyClick}
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-6 text-xl"
            >
              Buy BABACOIN - KSH 20
            </Button>
            <Button 
              variant="outline"
              className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-6 text-xl"
            >
              Learn More
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-white">
            <div className="bg-black/30 backdrop-blur-sm p-6 rounded-lg border border-yellow-500/30">
              <div className="text-4xl mb-2">🌍</div>
              <h3 className="mb-2 text-yellow-300">Pan-African</h3>
              <p className="text-sm text-white/80">United in heritage and vision</p>
            </div>
            <div className="bg-black/30 backdrop-blur-sm p-6 rounded-lg border border-green-500/30">
              <div className="text-4xl mb-2">💎</div>
              <h3 className="mb-2 text-green-300">Legacy Token</h3>
              <p className="text-sm text-white/80">Preserving history on-chain</p>
            </div>
            <div className="bg-black/30 backdrop-blur-sm p-6 rounded-lg border border-red-500/30">
              <div className="text-4xl mb-2">🚀</div>
              <h3 className="mb-2 text-red-300">Community Driven</h3>
              <p className="text-sm text-white/80">By the people, for the people</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
