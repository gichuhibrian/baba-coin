import { Heart, Twitter, Facebook, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-yellow-500/20 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl text-yellow-400 mb-4">Baba Coin</h3>
            <p className="text-gray-400">
              Preserving the legacy of Raila Amollo Odinga on the blockchain.
            </p>
          </div>

          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  About Baba
                </a>
              </li>
              <li>
                <a href="#tokenomics" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  Tokenomics
                </a>
              </li>
              <li>
                <a href="#purchase" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  Buy Tokens
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Connect With Us</h4>
            <div className="flex gap-4 mb-4">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </div>
            <p className="text-sm text-gray-400">
              babacoin@support.ke
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              © 2025 Baba Coin. A Pan-African Tribute Token.
            </p>
            <p className="text-gray-400 flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for Baba and Kenya
            </p>
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500">
              This is a commemorative fan token honoring Raila Amollo Odinga. 
              Not affiliated with any political party or government entity.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
