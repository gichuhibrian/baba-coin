import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';
import { Wallet, ShoppingCart, CheckCircle2 } from 'lucide-react';

export function PurchaseSection() {
  const [amount, setAmount] = useState('80000000');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const calculateTokens = (ksh: string) => {
    const value = parseFloat(ksh) || 0;
    return Math.floor(value / 20);
  };

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !phone || !amount) {
      toast.error('Please fill in all fields');
      return;
    }

    const tokens = calculateTokens(amount);
    if (tokens < 1) {
      toast.error('Minimum purchase is KSH 20 (1 token)');
      return;
    }

    // Mock purchase - in production this would connect to payment gateway
    toast.success(`Purchase initiated for ${tokens} BABACOIN tokens!`, {
      description: 'You will receive a payment prompt shortly via M-PESA'
    });
    
    // Reset form
    setAmount('80000000');
    setEmail('');
    setPhone('');
  };

  return (
    <section id="buy" className="py-20 px-4 bg-gradient-to-b from-black via-green-950 to-yellow-950">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl mb-4 text-yellow-400">Buy BABACOIN</h2>
          <p className="text-xl text-white/80">Join the Movement • Own a Piece of History</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="text-center text-white">
            <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wallet className="w-8 h-8 text-black" />
            </div>
            <h3 className="mb-2 text-yellow-300">Step 1</h3>
            <p className="text-sm text-white/80">Enter your details and amount</p>
          </div>
          <div className="text-center text-white">
            <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-black" />
            </div>
            <h3 className="mb-2 text-green-300">Step 2</h3>
            <p className="text-sm text-white/80">Complete payment via M-PESA</p>
          </div>
          <div className="text-center text-white">
            <div className="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-black" />
            </div>
            <h3 className="mb-2 text-red-300">Step 3</h3>
            <p className="text-sm text-white/80">Receive your BABACOIN tokens</p>
          </div>
        </div>

        <Card className="bg-black/70 border-yellow-500/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-yellow-400 text-3xl">Purchase Tokens</CardTitle>
            <CardDescription className="text-white/70">
              Secure your BABACOIN tokens today at KSH 20 per token
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePurchase} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border-yellow-500/30 text-white placeholder:text-white/50"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-white">M-PESA Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+254 712 345 678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-white/10 border-yellow-500/30 text-white placeholder:text-white/50"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount" className="text-white">Amount (KSH)</Label>
                <Input
                  id="amount"
                  type="number"
                  min="20"
                  step="20"
                  placeholder="80000000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="bg-white/10 border-yellow-500/30 text-white placeholder:text-white/50"
                  required
                />
                <p className="text-sm text-yellow-400">
                  You will receive: <span className="text-2xl">{calculateTokens(amount)}</span> BABACOIN tokens
                </p>
              </div>

              <div className="bg-gradient-to-r from-red-900/30 via-yellow-900/30 to-green-900/30 p-4 rounded-lg border border-yellow-500/30">
                <div className="flex justify-between text-white mb-2">
                  <span>Amount:</span>
                  <span>KSH {amount || '0'}</span>
                </div>
                <div className="flex justify-between text-white mb-2">
                  <span>Price per token:</span>
                  <span>KSH 20</span>
                </div>
                <div className="h-px bg-yellow-500/30 my-3"></div>
                <div className="flex justify-between text-yellow-400">
                  <span>Total Tokens:</span>
                  <span>{calculateTokens(amount)} BABACOIN</span>
                </div>
              </div>

              <Button 
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-6 text-xl"
              >
                Buy BABACOIN Now
              </Button>

              <p className="text-center text-white/60 text-sm">
                Secure payment powered by M-PESA • Your tokens will be sent to your wallet after confirmation
              </p>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-white/60 text-sm">
            By purchasing BABACOIN, you agree to our terms and conditions. This is a commemorative token and not a financial investment.
          </p>
        </div>
      </div>
    </section>
  );
}
