import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, QrCode, Plus, Users, Receipt, CheckCircle2, ArrowRight, AlertCircle, DollarSign, X } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '../lib/utils';

interface SplitBillScreenProps {
  onBack: () => void;
}

export function SplitBillScreen({ onBack }: SplitBillScreenProps) {
  const [step, setStep] = useState(1);
  const [totalBill, setTotalBill] = useState(750.86);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newFriendName, setNewFriendName] = useState('');
  
  const [friends, setFriends] = useState([
    { id: 1, name: 'Me', amount: 200.86, color: '#3b82f6', colorClass: 'bg-blue-500', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Varisha' },
    { id: 2, name: 'Cody', amount: 450.00, color: '#a855f7', colorClass: 'bg-purple-500', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cody' },
    { id: 3, name: 'Khalifa', amount: 100.00, color: '#ec4899', colorClass: 'bg-pink-500', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khalifa' },
  ]);

  const suggestedFriends = [
    { name: 'Sarah', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { name: 'Mike', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike' },
    { name: 'Alex', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    { name: 'Jessica', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica' },
  ];

  const colors = [
    { hex: '#f59e0b', class: 'bg-amber-500' },
    { hex: '#10b981', class: 'bg-emerald-500' },
    { hex: '#06b6d4', class: 'bg-cyan-500' },
    { hex: '#6366f1', class: 'bg-indigo-500' },
  ];

  const addFriend = (name: string, avatar?: string) => {
    const colorIdx = friends.length % colors.length;
    const newFriend = {
      id: Date.now(),
      name: name || 'New Friend',
      amount: 0,
      color: colors[colorIdx].hex,
      colorClass: colors[colorIdx].class,
      avatar: avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${name || Date.now()}`
    };
    setFriends([...friends, newFriend]);
    setShowAddModal(false);
    setNewFriendName('');
  };

  const removeFriend = (id: number) => {
    if (id === 1) return; // Don't remove 'Me'
    setFriends(friends.filter(f => f.id !== id));
  };

  const currentTotal = useMemo(() => {
    return friends.reduce((sum, f) => sum + f.amount, 0);
  }, [friends]);

  const isTotalCorrect = Math.abs(currentTotal - totalBill) < 0.01;

  const handleAmountChange = (id: number, val: string) => {
    const numVal = parseFloat(val) || 0;
    setFriends(prev => prev.map(f => f.id === id ? { ...f, amount: numVal } : f));
  };

  const chartData = useMemo(() => {
    return friends.map(f => ({
      name: f.name,
      value: f.amount,
      color: f.color
    }));
  }, [friends]);

  return (
    <div className="h-full flex flex-col bg-brand-dark">
      {/* Header */}
      <div className="px-6 pt-8 flex items-center justify-between mb-8">
        <button onClick={onBack} className="p-3 glass-card rounded-2xl">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-bold font-display">Split Bill</h2>
        <button className="p-3 glass-card rounded-2xl">
          <QrCode size={20} />
        </button>
      </div>

      <div className="flex-1 px-6 overflow-y-auto hide-scrollbar pb-10">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="glass-card p-8 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                <p className="text-gray-400 text-sm mb-2">Total Bill</p>
                <h1 className="text-5xl font-display font-bold text-brand-orange tracking-tight">
                  ${totalBill.toFixed(2)}
                </h1>
                <div className="mt-6 flex justify-center -space-x-3">
                  {friends.map((f) => (
                    <img 
                      key={f.id} 
                      src={f.avatar} 
                      className="w-10 h-10 rounded-full border-2 border-brand-dark" 
                      alt={f.name}
                    />
                  ))}
                  <button 
                    onClick={() => setShowAddModal(true)}
                    className="w-10 h-10 rounded-full bg-brand-gray border-2 border-brand-dark flex items-center justify-center text-gray-400 hover:bg-white/10 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-brand-orange" />
                    Split with
                  </div>
                  <span className="text-xs text-gray-500 font-normal">{friends.length} people</span>
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  {friends.map((f) => (
                    <div key={f.id} className="flex flex-col items-center gap-2 group relative">
                      {f.id !== 1 && (
                        <button 
                          onClick={() => removeFriend(f.id)}
                          className="absolute -top-1 -right-1 z-10 bg-red-500 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={10} />
                        </button>
                      )}
                      <div className="relative">
                        <img src={f.avatar} className="w-14 h-14 rounded-2xl object-cover border border-white/5" alt={f.name} />
                        <div className={cn("absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-brand-dark", f.colorClass)} />
                      </div>
                      <span className="text-xs text-gray-400 truncate w-full text-center">{f.name}</span>
                    </div>
                  ))}
                  <button 
                    onClick={() => setShowAddModal(true)}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-white/10 flex items-center justify-center text-gray-500 hover:border-brand-orange/50 hover:text-brand-orange transition-all">
                      <Plus size={24} />
                    </div>
                    <span className="text-xs text-gray-400">Add</span>
                  </button>
                </div>
              </div>

              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold flex items-center gap-2">
                    <Receipt size={18} className="text-brand-orange" />
                    Receipt Details
                  </h3>
                  <button className="text-xs text-brand-orange font-bold">Scan QR</button>
                </div>
                <div className="space-y-3 opacity-60">
                  <div className="flex justify-between text-sm">
                    <span>Oshiro Shabu - Team Dinner</span>
                    <span>$650.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax & Service (15%)</span>
                    <span>$100.86</span>
                  </div>
                  <div className="border-t border-white/5 pt-3 flex justify-between font-bold text-brand-orange">
                    <span>Total</span>
                    <span>$750.86</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setStep(2)}
                className="w-full orange-gradient py-5 rounded-3xl font-bold text-lg flex items-center justify-center gap-3"
              >
                Split Now
                <ArrowRight size={20} />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center">
                <div className="w-20 h-20 orange-gradient rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl shadow-brand-orange/20">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-2xl font-bold font-display">Adjust Split</h2>
                <p className="text-gray-400 mt-2">Manually input amounts for each person</p>
              </div>

              {/* Visual Representation */}
              <div className="glass-card p-6 flex flex-col items-center">
                <div className="w-full h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap justify-center gap-4 mt-2">
                  {friends.map(f => (
                    <div key={f.id} className="flex items-center gap-2">
                      <div className={cn("w-3 h-3 rounded-full", f.colorClass)} />
                      <span className="text-xs text-gray-400">{f.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total Check */}
              <div className={cn(
                "p-4 rounded-2xl flex items-center gap-3 transition-colors",
                isTotalCorrect ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
              )}>
                {isTotalCorrect ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                <div className="flex-1">
                  <p className="text-sm font-bold">
                    {isTotalCorrect ? "Total matches bill" : `Total: $${currentTotal.toFixed(2)} ($${(totalBill - currentTotal).toFixed(2)} remaining)`}
                  </p>
                </div>
                <div className="text-xs font-mono">
                  ${totalBill.toFixed(2)}
                </div>
              </div>

              <div className="space-y-4">
                {friends.map((f) => (
                  <div key={f.id} className="glass-card p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <img src={f.avatar} className="w-12 h-12 rounded-xl" alt={f.name} />
                        <div>
                          <p className="font-bold">{f.name}</p>
                          <p className="text-xs text-gray-400">Contributor</p>
                        </div>
                      </div>
                      <div className="relative w-32">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                          <DollarSign size={14} />
                        </div>
                        <input 
                          type="number"
                          step="0.01"
                          value={f.amount}
                          onChange={(e) => handleAmountChange(f.id, e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-8 pr-4 text-right font-display font-bold text-brand-orange focus:outline-none focus:border-brand-orange/50 transition-colors"
                        />
                      </div>
                    </div>
                    <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(f.amount / totalBill) * 100}%` }}
                        className={cn("absolute top-0 left-0 h-full rounded-full", f.colorClass)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(1)}
                  className="flex-1 glass-card py-5 rounded-3xl font-bold text-gray-400"
                >
                  Cancel
                </button>
                <button 
                  onClick={onBack}
                  disabled={!isTotalCorrect}
                  className={cn(
                    "flex-[2] py-5 rounded-3xl font-bold transition-all",
                    isTotalCorrect ? "orange-gradient" : "bg-white/10 text-gray-500 cursor-not-allowed"
                  )}
                >
                  Confirm Split
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Add Friend Modal */}
      <AnimatePresence>
        {showAddModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute bottom-0 left-0 right-0 bg-brand-dark border-t border-white/10 rounded-t-[40px] z-50 p-8 pb-12"
            >
              <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-8" />
              
              <h3 className="text-2xl font-bold font-display mb-6">Add Friend</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Quick Add</label>
                  <div className="flex gap-4 overflow-x-auto hide-scrollbar py-2">
                    {suggestedFriends.map((sf, idx) => (
                      <button 
                        key={idx}
                        onClick={() => addFriend(sf.name, sf.avatar)}
                        className="flex flex-col items-center gap-2 min-w-[70px]"
                      >
                        <img src={sf.avatar} className="w-14 h-14 rounded-2xl border border-white/5" alt={sf.name} />
                        <span className="text-xs text-gray-400">{sf.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <label className="text-sm text-gray-400 mb-2 block">Custom Name</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <input 
                      type="text" 
                      placeholder="Enter friend's name..."
                      value={newFriendName}
                      onChange={(e) => setNewFriendName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-brand-orange/50 transition-colors"
                    />
                  </div>
                </div>

                <button 
                  onClick={() => addFriend(newFriendName)}
                  disabled={!newFriendName.trim()}
                  className={cn(
                    "w-full py-5 rounded-3xl font-bold text-lg transition-all",
                    newFriendName.trim() ? "orange-gradient" : "bg-white/5 text-gray-500 cursor-not-allowed"
                  )}
                >
                  Add to Split
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
