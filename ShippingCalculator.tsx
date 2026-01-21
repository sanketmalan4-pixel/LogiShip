
import React, { useState, useEffect } from 'react';

interface Result {
  courier: string;
  price: number;
  days: string;
}

interface ShippingCalculatorProps {
  onResults: (results: Result[]) => void;
  onShipNow: (courier: string) => void;
}

const ShippingCalculator: React.FC<ShippingCalculatorProps> = ({ onResults, onShipNow }) => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [weight, setWeight] = useState('0.5');
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState<Result | null>(null);

  const calculateRates = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const data = [
        { courier: 'Delhivery Surface', price: 45, days: '4-6 Days' },
        { courier: 'BlueDart Express', price: 120, days: '1-2 Days' },
        { courier: 'Ecom Express', price: 55, days: '3-5 Days' },
        { courier: 'XpressBees', price: 42, days: '5-7 Days' },
      ];
      setResults(data);
      onResults(data);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 max-w-4xl mx-auto p-10">
      <form onSubmit={calculateRates} className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Pickup PIN</label>
          <input 
            type="text" 
            placeholder="110001" 
            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none text-black font-black"
            value={from}
            onChange={(e) => setFrom(e.target.value.replace(/\D/g,''))}
            maxLength={6}
            required
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Delivery PIN</label>
          <input 
            type="text" 
            placeholder="400001" 
            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none text-black font-black"
            value={to}
            onChange={(e) => setTo(e.target.value.replace(/\D/g,''))}
            maxLength={6}
            required
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Weight</label>
          <select 
            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none text-black font-black appearance-none"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          >
            <option value="0.5">0.5 kg</option>
            <option value="1">1.0 kg</option>
            <option value="5">5.0 kg</option>
          </select>
        </div>
        <div className="flex items-end">
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl hover:bg-indigo-700 transition-all uppercase tracking-widest text-xs shadow-lg shadow-indigo-100 disabled:opacity-50"
          >
            {loading ? '...' : 'Get Rates'}
          </button>
        </div>
      </form>

      {results.length > 0 && (
        <div className="mt-10 overflow-x-auto animate-in fade-in slide-in-from-bottom-4">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50">
                <th className="pb-4">Partner</th>
                <th className="pb-4">Price</th>
                <th className="pb-4">Time</th>
                <th className="pb-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {results.map((r, i) => (
                <tr key={i} className="group">
                  <td className="py-5 font-black text-gray-900">{r.courier}</td>
                  <td className="py-5 font-black text-indigo-600 italic text-lg">₹{r.price}</td>
                  <td className="py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">{r.days}</td>
                  <td className="py-5 text-right">
                    <button className="bg-white border-2 border-indigo-600 text-indigo-600 px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all">Ship</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ShippingCalculator;
