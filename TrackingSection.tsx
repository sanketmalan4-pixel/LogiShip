
import React, { useState } from 'react';

interface TrackingStep {
  status: string;
  location: string;
  time: string;
  completed: boolean;
}

interface TrackingSectionProps {
  onTrackUpdate: (status: string, id: string) => void;
}

const TrackingSection: React.FC<TrackingSectionProps> = ({ onTrackUpdate }) => {
  const [trackingId, setTrackingId] = useState('');
  const [loading, setLoading] = useState(false);
  const [trackingData, setTrackingData] = useState<TrackingStep[] | null>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const mockData: TrackingStep[] = [
        { status: 'Order Placed', location: 'Warehouse', time: '10:30 AM', completed: true },
        { status: 'In Transit', location: 'City Hub', time: '02:15 PM', completed: true },
        { status: 'Delivered', location: 'Destination', time: 'Expected Tomorrow', completed: false },
      ];
      setTrackingData(mockData);
      onTrackUpdate('In Transit', trackingId);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black text-gray-900 italic tracking-tighter uppercase">Track Shipment</h2>
        <p className="mt-4 text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Real-time visibility into your cargo</p>
      </div>

      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100">
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Enter AWB / Tracking ID"
            className="flex-1 px-6 py-5 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none text-xl text-black font-black uppercase placeholder-gray-300"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-gray-900 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-black transition-all shadow-xl shadow-gray-200"
          >
            {loading ? '...' : 'Search'}
          </button>
        </form>

        {trackingData && (
          <div className="mt-12 animate-in fade-in">
             <div className="flex items-center justify-between mb-10 pb-6 border-b border-gray-50">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Status</p>
                <p className="text-2xl font-black text-indigo-600 uppercase italic">On the way</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">ID</p>
                <p className="text-2xl font-black text-gray-900 uppercase tracking-tighter">{trackingId}</p>
              </div>
            </div>
            {/* Timeline logic... */}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackingSection;
