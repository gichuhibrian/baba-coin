import { useState } from 'react';
import { Smartphone, CreditCard, Shield, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

export function Purchase() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [tokenAmount, setTokenAmount] = useState('100');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const totalCost = parseInt(tokenAmount || '0') * 20;

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate M-Pesa STK Push
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }, 2000);
  };

  return (
    <section id="purchase" className="py-20 px-4 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-500 via-yellow-400 to-red-500">
            Buy Baba Coin
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Secure your piece of Kenyan history. Purchase tokens easily using M-Pesa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Purchase Form */}
          <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Smartphone className="w-8 h-8 text-green-500" />
              <h3 className="text-2xl text-white">M-Pesa Payment</h3>
            </div>

            <form onSubmit={handlePurchase} className="space-y-6">
              <div>
                <Label htmlFor="tokens" className="text-white mb-2 block">
                  Number of Tokens
                </Label>
                <Input
                  id="tokens"
                  type="number"
                  min="1"
                  max="10000"
                  value={tokenAmount}
                  onChange={(e) => setTokenAmount(e.target.value)}
                  className="bg-slate-900/50 border-slate-600 text-white"
                  placeholder="Enter amount"
                />
                <p className="text-sm text-gray-400 mt-2">
                  Minimum: 1 token • Maximum: 10,000 tokens per transaction
                </p>
              </div>

              <div>
                <Label htmlFor="phone" className="text-white mb-2 block">
                  M-Pesa Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="bg-slate-900/50 border-slate-600 text-white"
                  placeholder="07XX XXX XXX"
                  required
                />
                <p className="text-sm text-gray-400 mt-2">
                  You'll receive an M-Pesa prompt on your phone
                </p>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-300">Tokens:</span>
                  <span className="text-white">{tokenAmount || 0}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-300">Price per token:</span>
                  <span className="text-white">KSh 20</span>
                </div>
                <div className="border-t border-yellow-500/30 pt-2 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xl text-yellow-400">Total:</span>
                    <span className="text-2xl text-yellow-400">KSh {totalCost.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isProcessing || !phoneNumber || !tokenAmount}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-6 disabled:opacity-50"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  'Buy with M-Pesa'
                )}
              </Button>

              {showSuccess && (
                <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                  <div>
                    <p className="text-green-400">Purchase initiated!</p>
                    <p className="text-sm text-gray-300">Check your phone for M-Pesa prompt</p>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 backdrop-blur-sm border border-green-500/30 rounded-xl p-6">
              <CreditCard className="w-10 h-10 text-green-400 mb-4" />
              <h4 className="text-xl text-green-400 mb-3">How to Buy</h4>
              <ol className="space-y-2 text-gray-300 list-decimal list-inside">
                <li>Enter the number of tokens you want</li>
                <li>Provide your M-Pesa phone number</li>
                <li>Click "Buy with M-Pesa"</li>
                <li>Enter your M-Pesa PIN when prompted</li>
                <li>Receive your Baba Coins instantly!</li>
              </ol>
            </div>

            <div className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 backdrop-blur-sm border border-blue-500/30 rounded-xl p-6">
              <Shield className="w-10 h-10 text-blue-400 mb-4" />
              <h4 className="text-xl text-blue-400 mb-3">Secure & Safe</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span>Encrypted M-Pesa transactions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span>Instant token delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span>Blockchain verified ownership</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span>24/7 customer support</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-800/20 backdrop-blur-sm border border-yellow-500/30 rounded-xl p-6">
              <h4 className="text-xl text-yellow-400 mb-3">Token Supply Status</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Sold</span>
                    <span className="text-yellow-400">15,234,567 / 80,000,000</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-full transition-all duration-500" 
                      style={{ width: '25.39%' }}
                    />
                  </div>
                </div>
                <p className="text-sm text-gray-400">
                  Don't miss out! Only 80 million tokens will ever be minted.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600/10 via-yellow-600/10 to-green-600/10 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8 text-center">
          <p className="text-lg text-gray-300 mb-4">
            <strong className="text-yellow-400">Note:</strong> This is a commemorative fan token. 
            Please only invest what you can afford. Baba Coin is a tribute to greatness and unity.
          </p>
          <p className="text-sm text-gray-400">
            For support or inquiries: babacoin@support.ke • WhatsApp: +254 XXX XXX XXX
          </p>
        </div>
      </div>
    </section>
  );
}
