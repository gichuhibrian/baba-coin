import { Coins, TrendingUp, Lock, Globe } from 'lucide-react';

export function Tokenomics() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-green-500">
            Tokenomics
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Built on principles of transparency, fairness, and lasting value
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-800/20 backdrop-blur-sm border border-yellow-500/30 rounded-xl p-8 text-center">
            <Coins className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <div className="text-4xl text-yellow-400 mb-2">60M</div>
            <div className="text-white mb-2">Total Supply</div>
            <div className="text-sm text-gray-400">Fixed supply - No more minting</div>
          </div>

          <div className="bg-gradient-to-br from-red-600/20 to-red-800/20 backdrop-blur-sm border border-red-500/30 rounded-xl p-8 text-center">
            <TrendingUp className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <div className="text-4xl text-red-400 mb-2">KSh 20</div>
            <div className="text-white mb-2">Price Per Token</div>
            <div className="text-sm text-gray-400">Accessible to all Kenyans</div>
          </div>

          <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 backdrop-blur-sm border border-green-500/30 rounded-xl p-8 text-center">
            <Lock className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <div className="text-4xl text-green-400 mb-2">100%</div>
            <div className="text-white mb-2">Secure</div>
            <div className="text-sm text-gray-400">On-chain verification</div>
          </div>

          <div className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 backdrop-blur-sm border border-blue-500/30 rounded-xl p-8 text-center">
            <Globe className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <div className="text-4xl text-blue-400 mb-2">Pan-African</div>
            <div className="text-white mb-2">Unity Token</div>
            <div className="text-sm text-gray-400">For all of Africa</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-700/30 to-slate-800/30 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8 mb-8">
          <h3 className="text-3xl text-yellow-400 mb-6 text-center">Token Distribution</h3>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-white">Public Sale</span>
                <span className="text-yellow-400">70% (42M tokens)</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                <div className="bg-gradient-to-r from-red-500 to-red-600 h-full" style={{ width: '70%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-white">Community Initiatives</span>
                <span className="text-yellow-400">15% (9M tokens)</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                <div className="bg-gradient-to-r from-green-500 to-green-600 h-full" style={{ width: '15%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-white">Development & Marketing</span>
                <span className="text-yellow-400">10% (6M tokens)</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-full" style={{ width: '10%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-white">Reserve Fund</span>
                <span className="text-yellow-400">5% (3M tokens)</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-full" style={{ width: '5%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-red-600/10 to-red-800/10 backdrop-blur-sm border border-red-500/30 rounded-xl p-6">
            <h4 className="text-xl text-red-400 mb-3">Why Baba Coin?</h4>
            <p className="text-gray-300">
              A unique opportunity to own a piece of Kenyan history while supporting 
              community initiatives across Africa
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-600/10 to-green-800/10 backdrop-blur-sm border border-green-500/30 rounded-xl p-6">
            <h4 className="text-xl text-green-400 mb-3">Community First</h4>
            <p className="text-gray-300">
              15% of tokens dedicated to grassroots movements, education, 
              and social programs that Baba championed
            </p>
          </div>

          <div className="bg-gradient-to-br from-yellow-600/10 to-yellow-800/10 backdrop-blur-sm border border-yellow-500/30 rounded-xl p-6">
            <h4 className="text-xl text-yellow-400 mb-3">Forever On-Chain</h4>
            <p className="text-gray-300">
              Immutable blockchain technology ensures Baba's legacy 
              is preserved for future generations
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
