
import React, { useState } from 'react';

// Extend Window interface for Razorpay
declare global {
  interface Window {
    Razorpay: any;
  }
}

interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

interface Order {
  id: string;
  customer: string;
  destination: string;
  status: 'Delivered' | 'In Transit' | 'Pickup Scheduled' | 'Cancelled' | 'Out for Delivery';
  date: string;
  amount: number;
  type: 'Prepaid' | 'COD';
  weight: string;
  courier: string;
  awb: string;
  items: OrderItem[];
  address: { from: string; to: string };
}

interface Transaction {
  id: string;
  type: 'Credit' | 'Debit';
  category: 'Top-up' | 'Shipping' | 'Refund' | 'Transfer' | 'Insurance';
  description: string;
  amount: number;
  date: string;
  time: string;
  status: 'Success' | 'Processing' | 'Failed';
  mode: 'UPI' | 'Card' | 'Wallet' | 'System';
}

interface DashboardProps {
  user: { name: string; email: string };
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentTab, setCurrentTab] = useState('Overview');
  const [showRecharge, setShowRecharge] = useState(false);
  const [showShipNow, setShowShipNow] = useState(false);
  const [shipStep, setShipStep] = useState(1);
  const [walletBalance, setWalletBalance] = useState(14500);
  const [rechargeAmount, setRechargeAmount] = useState('');

  // KYC State (Remains same as per instructions)
  const [kycStep, setKycStep] = useState(1);
  const [kycStatus, setKycStatus] = useState<'Pending' | 'Review' | 'Verified'>('Pending');
  const [kycData, setKycData] = useState({
    businessType: 'Proprietorship',
    panNo: '',
    aadhaarNo: '',
    gstNo: '',
    bankName: '',
    accNo: '',
    ifsc: '',
    holderName: '',
    docs: {
      panImg: false,
      aadhaarFrontImg: false,
      aadhaarBackImg: false,
      gstImg: false,
      chequeImg: false
    }
  });

  // Sample Orders Data
  const [orders] = useState<Order[]>([
    { 
      id: 'ORD-990231', awb: '1288390211', customer: 'Rajesh Kumar', destination: 'Mumbai, MH', 
      status: 'Delivered', date: '28 Oct 2024', amount: 450, type: 'Prepaid', weight: '1.2 kg', courier: 'Delhivery',
      items: [{ name: 'Running Shoes', qty: 1, price: 450 }], address: { from: 'Delhi', to: 'Mumbai' }
    },
    { 
      id: 'ORD-990235', awb: '1288390244', customer: 'Sneha Gupta', destination: 'Bangalore, KA', 
      status: 'In Transit', date: '29 Oct 2024', amount: 890, type: 'COD', weight: '2.5 kg', courier: 'BlueDart',
      items: [{ name: 'Mixer Grinder', qty: 1, price: 890 }], address: { from: 'Delhi', to: 'Bangalore' }
    },
    { 
      id: 'ORD-990240', awb: '1288390299', customer: 'Vikram Singh', destination: 'Jaipur, RJ', 
      status: 'Out for Delivery', date: '30 Oct 2024', amount: 120, type: 'Prepaid', weight: '0.5 kg', courier: 'XpressBees',
      items: [{ name: 'Phone Case', qty: 2, price: 60 }], address: { from: 'Delhi', to: 'Jaipur' }
    }
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 'LS-TXN-88210', type: 'Credit', category: 'Top-up', description: 'Wallet Recharge via Razorpay', amount: 5000, date: '30 Oct 2024', time: '10:00 AM', status: 'Success', mode: 'UPI' },
    { id: 'LS-TXN-88215', type: 'Debit', category: 'Shipping', description: 'Freight - ORD-990231', amount: 65, date: '30 Oct 2024', time: '11:45 AM', status: 'Success', mode: 'Wallet' },
    { id: 'LS-TXN-88220', type: 'Debit', category: 'Shipping', description: 'Freight - ORD-990235', amount: 92, date: '31 Oct 2024', time: '09:30 AM', status: 'Processing', mode: 'Wallet' },
  ]);

  const navItems = [
    { name: 'Overview', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { name: 'Orders', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
    { name: 'Wallet', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
    { name: 'KYC', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
  ];

  const handlePayment = () => {
    const amount = Number(rechargeAmount);
    if (!amount || amount <= 0) return;
    setWalletBalance(prev => prev + amount);
    setTransactions([{
      id: `LS-TXN-${Math.floor(Math.random() * 100000)}`,
      type: 'Credit', category: 'Top-up', description: 'Wallet Recharge', amount: amount,
      date: 'Today', time: 'Now', status: 'Success', mode: 'UPI'
    }, ...transactions]);
    setShowRecharge(false);
    setRechargeAmount('');
  };

  const handleKycSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setKycStatus('Review');
  };

  const toggleDoc = (docKey: keyof typeof kycData.docs) => {
    setKycData({
      ...kycData,
      docs: { ...kycData.docs, [docKey]: !kycData.docs[docKey] }
    });
  };

  const StatusBadge = ({ status }: { status: string }) => {
    const styles: Record<string, string> = {
      'Delivered': 'bg-emerald-50 text-emerald-600',
      'In Transit': 'bg-blue-50 text-blue-600',
      'Out for Delivery': 'bg-amber-50 text-amber-600',
      'Cancelled': 'bg-rose-50 text-rose-600',
      'Success': 'bg-emerald-50 text-emerald-600',
      'Processing': 'bg-amber-50 text-amber-600',
      'Review': 'bg-indigo-50 text-indigo-600',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${styles[status] || 'bg-gray-100'}`}>
        {status}
      </span>
    );
  };

  const DocUpload = ({ label, isUploaded, onToggle }: { label: string, isUploaded: boolean, onToggle: () => void }) => (
    <div className="space-y-3">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <div 
        onClick={onToggle}
        className={`relative border-2 border-dashed rounded-[2rem] p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[140px] ${isUploaded ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-indigo-400'}`}
      >
        {isUploaded ? (
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white mb-2 shadow-lg shadow-emerald-100">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-[10px] font-black text-emerald-700 uppercase">Uploaded Successfully</p>
          </div>
        ) : (
          <>
            <svg className="w-8 h-8 text-slate-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4-4m4 4v12" /></svg>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Click to Upload Image</p>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans text-black">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 fixed lg:static z-40 flex flex-col w-72 h-full bg-slate-900 text-white shadow-2xl`}>
        <div className="p-10">
          <span className="text-3xl font-black text-indigo-400 tracking-tighter italic">LOGISHIP</span>
        </div>
        <nav className="flex-1 px-6 space-y-3">
          {navItems.map((item) => (
            <button key={item.name} onClick={() => setCurrentTab(item.name)} className={`w-full flex items-center space-x-4 p-4 rounded-[1.25rem] font-bold transition-all ${currentTab === item.name ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-900/40' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
              <span className="tracking-tight">{item.name}</span>
            </button>
          ))}
        </nav>
        <div className="p-8 border-t border-slate-800">
          <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-2xl cursor-pointer hover:bg-rose-500/10 transition-all group" onClick={onLogout}>
            <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center font-bold text-sm shadow-inner text-white">{user.name.charAt(0)}</div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold truncate text-white">{user.name}</p>
              <p className="text-[10px] font-black text-slate-500 group-hover:text-rose-400 transition-colors">SIGNOUT</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main UI */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-24 bg-white border-b border-gray-100 flex items-center justify-between px-12 sticky top-0 z-30">
          <div className="flex items-center space-x-8">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-slate-400 hover:text-indigo-600 transition-colors">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tighter italic">{currentTab}</h1>
          </div>
          <button 
            onClick={() => {setShowShipNow(true); setShipStep(1);}} 
            className="bg-slate-900 text-white px-8 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-indigo-600 transition-all active:scale-95 flex items-center space-x-3"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
            <span>Ship Now</span>
          </button>
        </header>

        <div className="p-10 space-y-12 animate-in fade-in duration-700">
          
          {/* OVERVIEW TAB - Professional Analytics */}
          {currentTab === 'Overview' && (
            <div className="space-y-12 max-w-7xl mx-auto">
              {/* Analytics Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { label: 'Delivered', val: '284', color: 'text-emerald-500', trend: '+14%' },
                  { label: 'In-Transit', val: '42', color: 'text-blue-500', trend: '+8%' },
                  { label: 'RTO Rate', val: '0.8%', color: 'text-rose-500', trend: '-2%' },
                  { label: 'Net Revenue', val: '₹1.2L', color: 'text-slate-900', trend: '+22%' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                    <div className="flex justify-between items-start mb-6">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>{stat.trend}</span>
                    </div>
                    <h4 className={`text-5xl font-black italic tracking-tighter ${stat.color}`}>{stat.val}</h4>
                    <div className="mt-8 h-1 w-full bg-slate-50 rounded-full overflow-hidden">
                       <div className={`h-full bg-indigo-600 opacity-20 w-[60%] transition-all group-hover:w-[80%]`}></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Activity & Carrier Performance */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-10 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Real-time Movements</h3>
                    <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">Full Feed</button>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {orders.slice(0, 3).map((order, i) => (
                      <div key={i} className="px-10 py-8 flex items-center justify-between hover:bg-gray-50 transition-all cursor-pointer">
                        <div className="flex items-center space-x-6">
                           <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                           </div>
                           <div>
                             <p className="text-base font-black text-slate-900">{order.customer}</p>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{order.id} • {order.destination}</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <StatusBadge status={order.status} />
                           <p className="text-[10px] font-black text-slate-300 mt-2 uppercase">Update 2m ago</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                   <h3 className="text-2xl font-black italic tracking-tighter mb-10 relative z-10">Carrier SLA</h3>
                   <div className="space-y-8 relative z-10">
                      {[
                        { name: 'Delhivery', rate: 96 },
                        { name: 'BlueDart', rate: 98 },
                        { name: 'XpressBees', rate: 91 }
                      ].map((carrier, i) => (
                        <div key={i} className="space-y-3">
                          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-indigo-400">
                            <span>{carrier.name}</span>
                            <span>{carrier.rate}% Success</span>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${carrier.rate}%` }}></div>
                          </div>
                        </div>
                      ))}
                   </div>
                   <button className="w-full mt-12 py-5 bg-white text-slate-900 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-indigo-600 hover:text-white transition-all">Download Report</button>
                </div>
              </div>
            </div>
          )}

          {/* ORDERS TAB - Professional Data Grid */}
          {currentTab === 'Orders' && (
            <div className="space-y-8 max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                 <div className="flex items-center space-x-6 flex-1">
                   <div className="relative flex-1 max-w-md">
                     <svg className="w-5 h-5 absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                     <input type="text" placeholder="Search by AWB, Name or Order ID..." className="pl-16 pr-6 py-5 bg-slate-50 border-none rounded-2xl text-[11px] font-black outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600 w-full text-black placeholder-slate-300 uppercase tracking-widest" />
                   </div>
                   <button className="px-6 py-5 bg-slate-50 rounded-2xl text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center space-x-3 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
                     <span>Advanced Filters</span>
                   </button>
                 </div>
                 <div className="flex items-center space-x-3">
                   <button className="px-6 py-5 border border-slate-100 rounded-2xl text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-slate-50 transition-all">Export (CSV)</button>
                   <button className="px-6 py-5 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all">Bulk Label (3)</button>
                 </div>
              </div>

              <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">
                      <tr>
                        <th className="px-10 py-10">Identifier & Date</th>
                        <th className="px-6 py-10">Recipient</th>
                        <th className="px-6 py-10">Carrier Details</th>
                        <th className="px-6 py-10">Status</th>
                        <th className="px-10 py-10 text-right">Value (INR)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-indigo-50/20 transition-all group">
                          <td className="px-10 py-10">
                            <p className="text-sm font-black text-indigo-600 mb-1">{order.id}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">{order.date}</p>
                          </td>
                          <td className="px-6 py-10">
                            <p className="text-sm font-black text-slate-900">{order.customer}</p>
                            <div className="flex items-center space-x-2 mt-2">
                               <span className="text-[9px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded uppercase tracking-tighter">{order.type}</span>
                               <span className="text-[10px] font-bold text-slate-400 uppercase">{order.destination}</span>
                            </div>
                          </td>
                          <td className="px-6 py-10">
                             <div className="flex items-center space-x-3">
                               <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center font-black text-[10px] text-slate-400 uppercase italic">
                                 {order.courier.slice(0,1)}
                               </div>
                               <div>
                                 <p className="text-xs font-bold text-slate-700">{order.courier}</p>
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{order.awb}</p>
                               </div>
                             </div>
                          </td>
                          <td className="px-6 py-10">
                            <StatusBadge status={order.status} />
                          </td>
                          <td className="px-10 py-10 text-right">
                             <p className="text-base font-black text-slate-900 italic tracking-tighter">₹{order.amount.toLocaleString()}</p>
                             <p className="text-[10px] font-bold text-slate-400 uppercase">{order.weight}</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* WALLET TAB - Professional Fintech Experience */}
          {currentTab === 'Wallet' && (
            <div className="space-y-12 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl flex flex-col justify-between min-h-[360px]">
                  <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
                  <div>
                    <div className="flex justify-between items-center mb-12">
                       <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">Operational Balance</p>
                       <div className="bg-white/5 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-emerald-400">Low Balance Alert Off</div>
                    </div>
                    <h2 className="text-8xl font-black italic tracking-tighter">₹{walletBalance.toLocaleString()}</h2>
                  </div>
                  <div className="flex items-center space-x-8 mt-12">
                    <button 
                      onClick={() => setShowRecharge(true)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-5 rounded-[1.25rem] font-black text-[11px] uppercase tracking-[0.2em] shadow-2xl shadow-indigo-900/50 transition-all active:scale-95"
                    >
                      Refill Wallet
                    </button>
                    <div className="h-12 w-px bg-white/10"></div>
                    <div>
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Hold / COD Pending</p>
                      <p className="text-xl font-black italic text-indigo-200">₹3,420</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div className="space-y-8">
                    <h3 className="text-lg font-black text-slate-900 italic tracking-tighter uppercase underline decoration-indigo-200 underline-offset-8">Financial Health</h3>
                    <div className="space-y-6">
                      <div className="flex justify-between items-center">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Monthly Spend</span>
                         <span className="text-xl font-black italic">₹12,400</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
                         <div className="h-full bg-indigo-600 w-[72%] rounded-full shadow-lg shadow-indigo-100"></div>
                      </div>
                      <div className="flex justify-between items-center">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Efficiency Rate</span>
                         <span className="text-xl font-black italic text-emerald-500">94.2%</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-full mt-12 py-5 bg-slate-50 hover:bg-slate-900 hover:text-white text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] rounded-2xl transition-all">Audit Full Ledger</button>
                </div>
              </div>

              {/* Transaction Ledger Table */}
              <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-10 py-10 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gray-50/20">
                  <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase italic">Ledger Entries</h3>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <svg className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                      <input type="text" placeholder="TXN REF ID..." className="pl-14 pr-6 py-4 bg-white border border-gray-100 rounded-2xl text-[10px] font-black outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600 w-64 text-black placeholder-slate-300" />
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <tr>
                        <th className="px-10 py-8">Timestamp</th>
                        <th className="px-6 py-8">Reference ID</th>
                        <th className="px-6 py-8">Type</th>
                        <th className="px-6 py-8">Narration</th>
                        <th className="px-6 py-8">Gateway</th>
                        <th className="px-10 py-8 text-right">Credit/Debit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {transactions.map((txn) => (
                        <tr key={txn.id} className="hover:bg-indigo-50/10 transition-colors group cursor-default">
                          <td className="px-10 py-8">
                            <p className="text-sm font-black text-slate-900">{txn.date}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">{txn.time}</p>
                          </td>
                          <td className="px-6 py-8">
                            <span className="text-[11px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg uppercase tracking-widest">{txn.id}</span>
                          </td>
                          <td className="px-6 py-8 text-[10px] font-black text-slate-500 uppercase tracking-widest">{txn.category}</td>
                          <td className="px-6 py-8">
                            <p className="text-sm font-bold text-slate-800 line-clamp-1">{txn.description}</p>
                          </td>
                          <td className="px-6 py-8">
                            <span className="text-[10px] font-black text-slate-400 uppercase border border-slate-100 px-3 py-1 rounded-md">{txn.mode}</span>
                          </td>
                          <td className={`px-10 py-8 text-right font-black italic text-base ${txn.type === 'Credit' ? 'text-emerald-500' : 'text-rose-500'}`}>
                            {txn.type === 'Credit' ? '+' : '-'} ₹{txn.amount.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* KYC TAB - Remain Same as per instructions */}
          {currentTab === 'KYC' && (
            <div className="max-w-5xl mx-auto pb-20">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-black italic tracking-tighter uppercase text-slate-900">KYC Verification Suite</h2>
                <p className="text-slate-500 mt-3 font-bold uppercase text-[10px] tracking-widest">Complete your identity check to enable COD Remittances & high-volume shipping</p>
              </div>

              {kycStatus === 'Review' ? (
                <div className="bg-white rounded-[3.5rem] p-16 text-center shadow-xl border border-indigo-50 animate-in zoom-in-95">
                  <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center text-white mx-auto mb-10 shadow-2xl shadow-indigo-200">
                    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-4">Application Under Review</h3>
                  <p className="text-slate-500 font-medium max-w-md mx-auto leading-relaxed">Our compliance team is verifying your documents. This typically takes 24-48 business hours. You will receive an email confirmation once verified.</p>
                  <button onClick={() => setKycStatus('Pending')} className="mt-10 text-indigo-600 font-black uppercase text-[10px] tracking-widest hover:underline">Revise Application</button>
                </div>
              ) : (
                <div className="bg-white rounded-[3.5rem] shadow-sm border border-slate-100 overflow-hidden">
                  {/* KYC Stepper */}
                  <div className="flex border-b border-slate-50 bg-slate-50/30">
                    {['Business Info', 'Document Upload', 'Banking Setup'].map((label, i) => (
                      <div key={i} className={`flex-1 p-8 text-center border-b-4 transition-all ${kycStep === i+1 ? 'border-indigo-600 bg-white' : 'border-transparent opacity-40'}`}>
                         <p className={`text-[10px] font-black uppercase tracking-widest ${kycStep === i+1 ? 'text-indigo-600' : 'text-slate-400'}`}>Step 0{i+1}</p>
                         <p className={`text-sm font-black mt-1 ${kycStep === i+1 ? 'text-slate-900' : 'text-slate-400'}`}>{label}</p>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleKycSubmit} className="p-12">
                    {kycStep === 1 && (
                      <div className="space-y-10 animate-in slide-in-from-right-8 duration-500">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                           <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Business Legal Type</label>
                             <select className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 font-black text-black outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600" value={kycData.businessType} onChange={e => setKycData({...kycData, businessType: e.target.value})}>
                               <option>Proprietorship</option>
                               <option>Private Limited</option>
                               <option>Individual / Seller</option>
                               <option>Partnership</option>
                             </select>
                           </div>
                           <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">PAN Number (Individual/Business)</label>
                             <input required type="text" maxLength={10} placeholder="ABCDE1234F" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 font-black text-black outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600 uppercase" value={kycData.panNo} onChange={e => setKycData({...kycData, panNo: e.target.value})} />
                           </div>
                           <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Aadhaar Number (12 Digits)</label>
                             <input required type="text" maxLength={12} placeholder="XXXX XXXX XXXX" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 font-black text-black outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600" value={kycData.aadhaarNo} onChange={e => setKycData({...kycData, aadhaarNo: e.target.value.replace(/\D/g,'')})} />
                           </div>
                           <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GSTIN (Optional for Individuals)</label>
                             <input type="text" maxLength={15} placeholder="27XXXXX0000X1Z5" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 font-black text-black outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600 uppercase" value={kycData.gstNo} onChange={e => setKycData({...kycData, gstNo: e.target.value})} />
                           </div>
                        </div>
                        <div className="flex justify-end pt-8">
                          <button type="button" onClick={() => setKycStep(2)} className="bg-indigo-600 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">Proceed to Uploads</button>
                        </div>
                      </div>
                    )}

                    {kycStep === 2 && (
                      <div className="space-y-10 animate-in slide-in-from-right-8 duration-500">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                          <DocUpload label="PAN Card Image" isUploaded={kycData.docs.panImg} onToggle={() => toggleDoc('panImg')} />
                          <DocUpload label="Aadhaar Front Side" isUploaded={kycData.docs.aadhaarFrontImg} onToggle={() => toggleDoc('aadhaarFrontImg')} />
                          <DocUpload label="Aadhaar Back Side" isUploaded={kycData.docs.aadhaarBackImg} onToggle={() => toggleDoc('aadhaarBackImg')} />
                          {kycData.businessType !== 'Individual / Seller' && (
                            <DocUpload label="GST Certificate" isUploaded={kycData.docs.gstImg} onToggle={() => toggleDoc('gstImg')} />
                          )}
                        </div>
                        <div className="flex justify-between items-center pt-8 border-t border-slate-50">
                           <button type="button" onClick={() => setKycStep(1)} className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Go Back</button>
                           <button type="button" onClick={() => setKycStep(3)} className="bg-indigo-600 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">Setup Banking</button>
                        </div>
                      </div>
                    )}

                    {kycStep === 3 && (
                      <div className="space-y-10 animate-in slide-in-from-right-8 duration-500">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                           <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Account Holder Name</label>
                             <input required type="text" placeholder="Full Name as per Bank" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 font-black text-black outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600" value={kycData.holderName} onChange={e => setKycData({...kycData, holderName: e.target.value})} />
                           </div>
                           <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Bank Name</label>
                             <input required type="text" placeholder="e.g. HDFC Bank" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 font-black text-black outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600" value={kycData.bankName} onChange={e => setKycData({...kycData, bankName: e.target.value})} />
                           </div>
                           <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Account Number</label>
                             <input required type="password" placeholder="Re-enter for safety" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 font-black text-black outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600" value={kycData.accNo} onChange={e => setKycData({...kycData, accNo: e.target.value})} />
                           </div>
                           <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">IFSC Code</label>
                             <input required type="text" placeholder="HDFC0001234" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 font-black text-black outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600 uppercase" value={kycData.ifsc} onChange={e => setKycData({...kycData, ifsc: e.target.value})} />
                           </div>
                        </div>
                        <div className="pt-6">
                           <DocUpload label="Cancelled Cheque / Bank Passbook Image" isUploaded={kycData.docs.chequeImg} onToggle={() => toggleDoc('chequeImg')} />
                        </div>
                        <div className="flex justify-between items-center pt-8 border-t border-slate-50">
                           <button type="button" onClick={() => setKycStep(2)} className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Back to Documents</button>
                           <button type="submit" className="bg-slate-900 text-white px-16 py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-indigo-600 transition-all active:scale-95">Complete Verification</button>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>
          )}

        </div>
      </main>

      {/* RECHARGE MODAL */}
      {showRecharge && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md text-black">
          <div className="bg-white rounded-[3rem] shadow-2xl max-w-md w-full p-12 animate-in zoom-in-95 duration-300">
             <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">Refill Wallet</h3>
                <div className="bg-emerald-50 px-3 py-1 rounded-full text-[9px] font-black text-emerald-600 uppercase tracking-widest">Secured Gateway</div>
             </div>
             <div className="space-y-6">
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300 italic">₹</span>
                  <input type="number" placeholder="0.00" className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-6 py-6 font-black text-4xl outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-indigo-600 text-black placeholder-slate-200" value={rechargeAmount} onChange={(e) => setRechargeAmount(e.target.value)} />
                </div>
                <div className="grid grid-cols-3 gap-3">
                   {[2000, 5000, 10000].map(amt => (
                     <button key={amt} onClick={() => setRechargeAmount(amt.toString())} className="py-3 border border-slate-100 rounded-xl text-[10px] font-black text-slate-500 hover:bg-indigo-600 hover:text-white transition-all uppercase tracking-widest">₹{amt.toLocaleString()}</button>
                   ))}
                </div>
                <button onClick={handlePayment} className="w-full bg-indigo-600 text-white font-black py-6 rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all uppercase tracking-widest text-xs">Confirm Top-up</button>
                <button onClick={() => setShowRecharge(false)} className="w-full text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900">Cancel Payment</button>
             </div>
          </div>
        </div>
      )}

      {/* SHIP NOW MODAL PLACEHOLDER */}
      {showShipNow && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md text-black">
           <div className="bg-white rounded-[3.5rem] shadow-2xl max-w-2xl w-full p-16 animate-in zoom-in-95 duration-300 text-center">
              <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-4 text-slate-900">Ship Now</h3>
              <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] mb-12">New Shipment Wizard Coming Soon</p>
              <button onClick={() => setShowShipNow(false)} className="bg-slate-900 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-600 transition-all">Close</button>
           </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
