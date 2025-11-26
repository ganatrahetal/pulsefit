import { useState } from 'react';
import { ArrowLeft, CreditCard, Plus, TrendingUp, TrendingDown, Coffee, Droplets, Zap, ShoppingBag, Scan, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PaymentSystemProps {
  onNavigate: (view: string) => void;
  onBack: () => void;
}

interface Transaction {
  id: string;
  type: 'debit' | 'credit';
  description: string;
  amount: number;
  date: string;
  category: string;
  icon: string;
}

export function PaymentSystem({ onBack }: PaymentSystemProps) {
  const [balance, setBalance] = useState(45.50);
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [addAmount, setAddAmount] = useState('');
  const [showPayment, setShowPayment] = useState(false);

  const transactions: Transaction[] = [
    { id: '1', type: 'debit', description: 'Protein Shake', amount: 6.50, date: '2 hours ago', category: 'Food', icon: 'coffee' },
    { id: '2', type: 'debit', description: 'Sports Drink', amount: 3.99, date: 'Yesterday', category: 'Beverage', icon: 'droplets' },
    { id: '3', type: 'credit', description: 'Wallet Top-up', amount: 50.00, date: '2 days ago', category: 'Top-up', icon: 'plus' },
    { id: '4', type: 'debit', description: 'Energy Bar', amount: 4.50, date: '3 days ago', category: 'Food', icon: 'zap' },
    { id: '5', type: 'debit', description: 'Gym Merchandise', amount: 29.99, date: '5 days ago', category: 'Retail', icon: 'bag' },
    { id: '6', type: 'debit', description: 'Smoothie Bowl', amount: 8.50, date: '6 days ago', category: 'Food', icon: 'coffee' },
  ];

  const quickAddAmounts = [10, 25, 50, 100];

  const products = [
    { name: 'Protein Shake', price: 6.50, category: 'Food', available: true, image: 'https://images.unsplash.com/photo-1675897275724-202ce4be4f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwc2hha2UlMjBzbW9vdGhpZXxlbnwxfHx8fDE3NjI5MTgyNDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { name: 'Sports Drink', price: 3.99, category: 'Beverage', available: true, image: 'https://images.unsplash.com/photo-1648313021325-d81f28d57824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBkcmluayUyMGJvdHRsZXxlbnwxfHx8fDE3NjI5MjA3OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { name: 'Energy Bar', price: 4.50, category: 'Snack', available: true, image: 'https://images.unsplash.com/photo-1597776776796-092650d7afed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwZW5lcmd5JTIwYmFyfGVufDF8fHx8MTc2MjkyMDc5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { name: 'Smoothie Bowl', price: 8.50, category: 'Food', available: true, image: 'https://images.unsplash.com/photo-1588068403046-169c80c69938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGhpZSUyMGJvd2wlMjBmcnVpdHxlbnwxfHx8fDE3NjI4MjA4Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { name: 'Pre-Workout', price: 5.99, category: 'Supplement', available: true, image: 'https://images.unsplash.com/photo-1704650311162-153bbf7f17b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmUlMjB3b3Jrb3V0JTIwc3VwcGxlbWVudHxlbnwxfHx8fDE3NjI5MjA3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { name: 'BCAA Drink', price: 4.99, category: 'Supplement', available: true, image: 'https://images.unsplash.com/photo-1518622940180-d56bc25ac1af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiY2FhJTIwZml0bmVzcyUyMGRyaW5rfGVufDF8fHx8MTc2MjkyMDc5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
  ];

  const handleAddFunds = (amount: number) => {
    setBalance(balance + amount);
    setShowAddFunds(false);
    setAddAmount('');
  };

  const handleQuickPurchase = (product: typeof products[0]) => {
    if (balance >= product.price) {
      setBalance(balance - product.price);
      setShowPayment(true);
      setTimeout(() => setShowPayment(false), 2000);
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'coffee': return <Coffee className="h-4 w-4" />;
      case 'droplets': return <Droplets className="h-4 w-4" />;
      case 'plus': return <Plus className="h-4 w-4" />;
      case 'zap': return <Zap className="h-4 w-4" />;
      case 'bag': return <ShoppingBag className="h-4 w-4" />;
      default: return <Coffee className="h-4 w-4" />;
    }
  };

  const totalSpent = transactions
    .filter(t => t.type === 'debit')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button 
            onClick={onBack}
            variant="ghost"
            className="text-white/70 hover:text-white hover:bg-white/5 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-4xl text-white mb-2">Digital Wallet</h1>
          <p className="text-white/50">Cashless payments throughout the facility</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Balance Card - Enhanced */}
            <Card className="relative overflow-hidden bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-white/10 backdrop-blur-sm p-0">
              <div className="absolute inset-0 opacity-20">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1761971975769-97e598bf526b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBneW0lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjI5MDU4OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Gym background"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
              <div className="relative z-10 p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-white/70 mb-2">Available Balance</p>
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="text-6xl text-white">${balance.toFixed(2)}</span>
                      <Badge className="bg-green-500/30 text-green-200 border-green-500/50">
                        Active
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-white/50">
                      <Sparkles className="h-4 w-4" />
                      <span>Earn 1 point per dollar spent</span>
                    </div>
                  </div>
                  <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                    <CreditCard className="h-10 w-10 text-white" />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => setShowAddFunds(!showAddFunds)}
                    size="lg"
                    className="bg-white text-purple-900 hover:bg-white/90 shadow-lg"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Add Funds
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/20 text-[rgb(84,182,0)] hover:bg-white/10 backdrop-blur-sm"
                  >
                    <Scan className="h-5 w-5 mr-2" />
                    Tap to Pay
                  </Button>
                </div>
              </div>
            </Card>

            {/* Add Funds Section */}
            {showAddFunds && (
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6 animate-in fade-in slide-in-from-top-2">
                <h3 className="text-xl text-white mb-4">Add Funds</h3>
                
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {quickAddAmounts.map(amount => (
                    <Button
                      key={amount}
                      onClick={() => handleAddFunds(amount)}
                      variant="outline"
                      className="border-white/20 text-[rgb(51,158,0)] hover:bg-white/10 hover:border-purple-500/50 hover:scale-105 transition-all h-20 text-xl"
                    >
                      ${amount}
                    </Button>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Input
                    type="number"
                    placeholder="Custom amount"
                    value={addAmount}
                    onChange={(e) => setAddAmount(e.target.value)}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40 h-12"
                  />
                  <Button
                    onClick={() => handleAddFunds(parseFloat(addAmount) || 0)}
                    disabled={!addAmount || parseFloat(addAmount) <= 0}
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white disabled:opacity-50"
                  >
                    Add
                  </Button>
                </div>
              </Card>
            )}

            {/* Payment Success Animation */}
            {showPayment && (
              <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30 backdrop-blur-sm p-8 text-center animate-in fade-in zoom-in">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/30 flex items-center justify-center animate-pulse">
                  <CreditCard className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="text-2xl text-white mb-2">Payment Successful!</h3>
                <p className="text-white/70">Your purchase has been processed</p>
              </Card>
            )}

            {/* Quick Purchase - Enhanced with Images */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl text-white">Quick Purchase</h3>
                <span className="text-white/50">Tap any item to buy</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {products.map((product, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickPurchase(product)}
                    className="relative overflow-hidden p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-105 hover:shadow-lg transition-all text-left group"
                  >
                    {product.image && (
                      <div className="w-full h-24 mb-3 rounded-lg overflow-hidden">
                        <ImageWithFallback 
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between mb-2">
                      <Badge className="bg-white/10 text-white/70 border-white/20 text-xs">
                        {product.category}
                      </Badge>
                    </div>
                    <h4 className="text-white mb-1 group-hover:text-purple-300 transition-colors">{product.name}</h4>
                    <p className="text-2xl text-white">${product.price}</p>
                  </button>
                ))}
              </div>
            </Card>

            {/* Transaction History - Enhanced */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <h3 className="text-xl text-white mb-6">Recent Transactions</h3>
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        transaction.type === 'credit' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-purple-500/20 text-purple-400'
                      }`}>
                        {getIcon(transaction.icon)}
                      </div>
                      <div>
                        <p className="text-white">{transaction.description}</p>
                        <p className="text-white/50">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-xl ${
                        transaction.type === 'credit' ? 'text-green-400' : 'text-white'
                      }`}>
                        {transaction.type === 'credit' ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </p>
                      <Badge className="bg-white/10 text-white/70 border-white/20 text-xs mt-1">
                        {transaction.category}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Spending Summary */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <h3 className="text-xl text-white mb-6">This Month</h3>
              
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70">Total Spent</span>
                    <div className="flex items-center gap-2 text-red-400">
                      <TrendingDown className="h-4 w-4" />
                      <span className="text-xl">${totalSpent.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70">Total Added</span>
                    <div className="flex items-center gap-2 text-green-400">
                      <TrendingUp className="h-4 w-4" />
                      <span className="text-xl">$50.00</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Transactions</span>
                    <span className="text-2xl text-white">{transactions.length}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Spending by Category */}
            <Card className="bg-gradient-to-br from-purple-600/10 to-blue-600/10 border-white/10 backdrop-blur-sm p-6">
              <h3 className="text-xl text-white mb-4">Top Categories</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70">Food & Drinks</span>
                    <span className="text-white">$19.49</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-600 to-blue-600" style={{ width: '60%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70">Retail</span>
                    <span className="text-white">$29.99</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-600 to-blue-600" style={{ width: '40%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70">Supplements</span>
                    <span className="text-white">$4.50</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-600 to-blue-600" style={{ width: '20%' }} />
                  </div>
                </div>
              </div>
            </Card>

            {/* Payment Methods */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <h3 className="text-xl text-white mb-4">Payment Methods</h3>
              
              <div className="space-y-3">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                        <CreditCard className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-white">•••• 4242</p>
                        <p className="text-white/50">Visa</p>
                      </div>
                    </div>
                    <Badge className="bg-purple-500/30 text-purple-200 border-purple-500/50">
                      Primary
                    </Badge>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full border-white/20 text-[rgb(89,22,139)] hover:bg-white/10"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Payment Method
                </Button>
              </div>
            </Card>

            {/* Quick Tips */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-6">
              <h3 className="text-xl text-white mb-4">Benefits</h3>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Earn 1 point for every $1 spent</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>No transaction fees on purchases</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Auto top-up when balance is low</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}