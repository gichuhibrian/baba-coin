import { RotatingCoin } from './RotatingCoin';
import { Star } from 'lucide-react';
import railaPortrait from 'figma:asset/682754097ea616010a161be1c30c59f9235020d9.png';
import babaPdf from './../assets/baba-coin.pdf';

export function Hero() {
  const nicknames = ['TINGA', 'JAKOM', 'NYUNDO', 'RAO'];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Raila Background Image */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-slate-900" />
        <img
          src={railaPortrait}
          alt="Raila Amollo Odinga"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Pan-African Color Accents */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-red-600/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-green-600/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent" />
      </div>

      {/* Rotating Coin Background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <RotatingCoin />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-400 to-green-500">
          BABA COIN
        </h1>

        {/* Nicknames */}
        <div className="flex justify-center gap-3 mb-6 flex-wrap">
          {nicknames.map((nickname, index) => (
            <div
              key={nickname}
              className="px-6 py-2 bg-gradient-to-r from-red-600/30 via-yellow-600/30 to-green-600/30 backdrop-blur-sm border-2 rounded-full animate-pulse"
              style={{
                borderColor: index === 0 ? '#ef4444' : index === 1 ? '#eab308' : index === 2 ? '#22c55e' : '#f59e0b',
                animationDelay: `${index * 200}ms`
              }}
            >
              <span className="text-xl md:text-2xl text-white">{nickname}</span>
            </div>
          ))}
        </div>

        <div className="space-y-4 mb-8">
          <p className="text-2xl md:text-4xl text-yellow-400">
            Honoring Raila Amollo Odinga
          </p>
          <p className="text-xl md:text-2xl text-white">
            Kenya's 2nd Prime Minister • The People's President
          </p>
          <p className="text-lg md:text-xl text-gray-300 italic">
            "Preserving Baba's Legacy On-Chain"
          </p>
          <p className="text-md md:text-lg text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-yellow-300 to-green-400">
            The Lion of Democracy • Champion of the People • Voice of Africa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-red-600/20 to-red-800/20 backdrop-blur-sm border border-red-500/30 rounded-lg p-6">
            <div className="text-3xl md:text-4xl text-yellow-400 mb-2">80M</div>
            <div className="text-white">Total Tokens</div>
          </div>
          <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 backdrop-blur-sm border border-green-500/30 rounded-lg p-6">
            <div className="text-3xl md:text-4xl text-yellow-400 mb-2">KSh 20</div>
            <div className="text-white">Per Token</div>
          </div>
          <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-800/20 backdrop-blur-sm border border-yellow-500/30 rounded-lg p-6">
            <div className="text-3xl md:text-4xl text-yellow-400 mb-2">1 Legacy</div>
            <div className="text-white">Forever</div>
          </div>
        </div>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="#purchase"
            className="px-8 py-4 bg-gradient-to-r from-red-600 via-yellow-500 to-green-600 text-white rounded-full hover:scale-105 transition-transform"
          >
            Buy Baba Coin
          </a>
          <a
            target="_blank"
            href={babaPdf}
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-full hover:bg-white/20 transition-colors"
          >
            Read More Documentation
          </a>
        </div>
      </div>
    </div>
  );
}
