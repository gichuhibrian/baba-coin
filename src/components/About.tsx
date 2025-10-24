import { Heart, Users, Trophy, Flame } from 'lucide-react';
import railaPortrait from 'figma:asset/682754097ea616010a161be1c30c59f9235020d9.png';

export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-400 to-green-500">
            Celebrating A Great Soul
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A tribute to Raila Amollo Odinga - A champion of democracy, a voice for the people, 
            and an icon of Pan-African unity
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 rounded-2xl blur-xl opacity-30" />
            <div className="relative bg-slate-800 rounded-2xl p-2 border-4 border-yellow-400">
              <img 
                src={railaPortrait}
                alt="Raila Amollo Odinga" 
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-red-600/20 to-red-800/20 backdrop-blur-sm border border-red-500/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Trophy className="w-8 h-8 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl text-yellow-400 mb-2">Kenya's 2nd Prime Minister</h3>
                  <p className="text-gray-300">
                    Served with distinction, championing democratic reforms and constitutional change
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 backdrop-blur-sm border border-green-500/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Users className="w-8 h-8 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl text-yellow-400 mb-2">The People's President</h3>
                  <p className="text-gray-300">
                    A tireless advocate for social justice, equality, and the rights of all Kenyans
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-800/20 backdrop-blur-sm border border-yellow-500/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Flame className="w-8 h-8 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl text-yellow-400 mb-2">Pan-African Icon</h3>
                  <p className="text-gray-300">
                    A symbol of African unity, leadership, and the fight for a better future
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-600/20 to-slate-800/20 backdrop-blur-sm border border-gray-500/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Heart className="w-8 h-8 text-red-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl text-red-400 mb-2">Legacy Forever</h3>
                  <p className="text-gray-300">
                    Baba Coin immortalizes his contributions and ensures his spirit lives on-chain for generations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600/10 via-yellow-600/10 to-green-600/10 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8 text-center">
          <p className="text-2xl md:text-3xl text-white italic mb-4">
            "This coin is more than just a token - it's a celebration of greatness, 
            a testament to resilience, and a beacon of hope for Africa's future."
          </p>
          <p className="text-xl text-yellow-400">- The Baba Coin Community</p>
        </div>
      </div>
    </section>
  );
}
