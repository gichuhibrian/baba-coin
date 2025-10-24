import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-green-900 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl mb-4 text-yellow-400">The People's President</h2>
          <p className="text-xl text-white/80">Honoring Raila Amolo Odinga</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-black/50 border-yellow-500/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-yellow-400">A Legacy of Leadership</CardTitle>
            </CardHeader>
            <CardContent className="text-white/90">
              <p className="mb-4">
                Raila Amolo Odinga served as Kenya's 2nd Prime Minister, dedicating his life to 
                the pursuit of democracy, justice, and Pan-African unity.
              </p>
              <p className="mb-4">
                Known affectionately as "Baba" (Father), he championed the rights of ordinary 
                Kenyans and fought tirelessly for electoral reforms and constitutional changes.
              </p>
              <p>
                His vision for a united, prosperous Africa lives on through initiatives like 
                BABACOIN, bringing his legacy into the digital age.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-black/50 border-green-500/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-green-400">Pan-African Vision</CardTitle>
            </CardHeader>
            <CardContent className="text-white/90">
              <div className="mb-4">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1655102718560-19dd4971f87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFwJTIwY29udGluZW50fGVufDF8fHx8MTc2MTIzMjM2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="African continent"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              </div>
              <p className="mb-4">
                A strong advocate for African integration, Raila worked towards strengthening 
                the East African Community and promoting continental unity.
              </p>
              <p>
                BABACOIN embodies this Pan-African spirit, uniting people across borders in 
                celebration of a shared heritage and vision for the future.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-r from-red-900/50 via-yellow-900/50 to-green-900/50 border-yellow-500/50 backdrop-blur-sm">
          <CardContent className="py-8">
            <div className="grid md:grid-cols-4 gap-6 text-center text-white">
              <div>
                <div className="text-4xl mb-2 text-yellow-400">1945</div>
                <p className="text-sm">Born in Maseno</p>
              </div>
              <div>
                <div className="text-4xl mb-2 text-green-400">2008</div>
                <p className="text-sm">Prime Minister</p>
              </div>
              <div>
                <div className="text-4xl mb-2 text-red-400">5×</div>
                <p className="text-sm">Presidential Candidate</p>
              </div>
              <div>
                <div className="text-4xl mb-2 text-yellow-400">2025</div>
                <p className="text-sm">Legacy Continues</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
