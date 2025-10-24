import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Coins, Users, Lock, TrendingUp } from 'lucide-react';

export function TokenomicsSection() {
  return (
    <section className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl mb-4 text-yellow-400">Tokenomics</h2>
          <p className="text-xl text-white/80">Built for the Community, By the Community</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-yellow-900/50 to-yellow-950/50 border-yellow-500/50">
            <CardHeader>
              <Coins className="w-12 h-12 text-yellow-400 mb-2" />
              <CardTitle className="text-yellow-300">Price</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl text-white mb-2">KSH 25</div>
              <p className="text-white/70 text-sm">Per Token</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-900/50 to-green-950/50 border-green-500/50">
            <CardHeader>
              <Users className="w-12 h-12 text-green-400 mb-2" />
              <CardTitle className="text-green-300">Community</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl text-white mb-2">80%</div>
              <p className="text-white/70 text-sm">For the People</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-900/50 to-red-950/50 border-red-500/50">
            <CardHeader>
              <Lock className="w-12 h-12 text-red-400 mb-2" />
              <CardTitle className="text-red-300">Locked</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl text-white mb-2">15%</div>
              <p className="text-white/70 text-sm">Development Fund</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900/50 to-blue-950/50 border-blue-500/50">
            <CardHeader>
              <TrendingUp className="w-12 h-12 text-blue-400 mb-2" />
              <CardTitle className="text-blue-300">Marketing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl text-white mb-2">5%</div>
              <p className="text-white/70 text-sm">Growth & Awareness</p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-r from-yellow-900/30 via-green-900/30 to-red-900/30 border-yellow-500/30">
          <CardHeader>
            <CardTitle className="text-center text-yellow-400 text-3xl">Why BABACOIN?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 text-white">
              <div className="text-center p-4">
                <div className="text-5xl mb-3">🏛️</div>
                <h3 className="mb-2 text-yellow-300">Historical Significance</h3>
                <p className="text-white/80 text-sm">
                  Immortalizing the legacy of a political giant on the blockchain
                </p>
              </div>
              <div className="text-center p-4">
                <div className="text-5xl mb-3">🤝</div>
                <h3 className="mb-2 text-green-300">Unity & Solidarity</h3>
                <p className="text-white/80 text-sm">
                  Bringing together supporters across Africa and the diaspora
                </p>
              </div>
              <div className="text-center p-4">
                <div className="text-5xl mb-3">📈</div>
                <h3 className="mb-2 text-red-300">Community Ownership</h3>
                <p className="text-white/80 text-sm">
                  A token owned and governed by the people it represents
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
