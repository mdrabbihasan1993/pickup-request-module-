
import React, { useState, useEffect, useRef } from 'react';
import { 
  Truck, 
  Package, 
  Clock, 
  CheckCircle, 
  Plus, 
  Search, 
  MoreVertical, 
  MapPin, 
  AlertCircle,
  TrendingUp,
  ChevronRight,
  XCircle,
  Zap,
  MessageSquareWarning,
  Phone,
  User,
  Trash2
} from 'lucide-react';
import { Shipment } from './types';

const App = () => {
  const [view, setView] = useState('dashboard'); // 'dashboard', 'new-request'
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [serviceType, setServiceType] = useState('regular'); // 'regular' or 'express'
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Mock Data
  const [shipments] = useState<Shipment[]>([
    { id: 'PU-8821', service: 'Regular', items: 3, weight: '12.5kg', status: 'Pending', date: '2023-10-25 09:00', location: 'Main Warehouse' },
    { id: 'PU-8825', service: 'Express', items: 1, weight: '2.0kg', status: 'Accepted', date: '2023-10-24 14:30', location: 'Outlet B', riderName: 'John Doe', riderNumber: '+1 234 567 890' },
    { id: 'PU-8829', service: 'Regular', items: 5, weight: '45.0kg', status: 'Completed', date: '2023-10-23 11:15', location: 'Main Warehouse', riderName: 'Sarah Smith', riderNumber: '+1 987 654 321' },
    { id: 'PU-8832', service: 'Regular', items: 2, weight: '5.5kg', status: 'Pending', date: '2023-10-25 10:45', location: 'Outlet A' },
    { id: 'PU-8835', service: 'Express', items: 4, weight: '18.2kg', status: 'Declined', date: '2023-10-25 11:20', location: 'Main Warehouse' },
  ]);

  const stats = [
    { label: 'Pending', value: '12', icon: Clock, color: 'text-[#ff751f]', bg: 'bg-orange-50' },
    { label: 'Accepted', value: '48', icon: Truck, color: 'text-[#1a3762]', bg: 'bg-blue-50' },
    { label: 'Completed', value: '156', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Declined', value: '3', icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-orange-50 text-[#ff751f] border-orange-100';
      case 'Accepted': return 'bg-blue-50 text-[#1a3762] border-blue-100';
      case 'Completed': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Declined': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  const filteredShipments = shipments.filter(s => 
    (activeTab === 'all' || s.status.toLowerCase().includes(activeTab)) &&
    (s.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
     s.service.toLowerCase().includes(searchTerm.toLowerCase()) || 
     s.location.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleComplain = (id: string) => {
    alert(`Complaint initiated for Shipment ${id}`);
    setActiveMenuId(null);
  };

  const handleCancel = (id: string) => {
    alert(`Cancellation requested for Shipment ${id}`);
    setActiveMenuId(null);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 relative">
      <div className="flex h-screen overflow-hidden">
        <main className="flex-1 overflow-y-auto bg-white">
          <div className="p-4 sm:p-6 lg:p-12 max-w-7xl mx-auto">
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#1a3762]">Logistics Overview</h1>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">Control your pickup flow and fleet coordination</p>
              </div>
              <button 
                onClick={() => setView(view === 'dashboard' ? 'new-request' : 'dashboard')}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg text-sm sm:text-base ${
                  view === 'dashboard' 
                  ? 'bg-[#ff751f] hover:bg-[#e66a1c] text-white shadow-orange-200' 
                  : 'bg-white border-2 border-[#1a3762] text-[#1a3762] hover:bg-slate-50'
                }`}
              >
                {view === 'dashboard' ? <Plus size={18} strokeWidth={3} /> : <ChevronRight size={16} className="rotate-180" />}
                {view === 'dashboard' ? 'New Pickup' : 'Back Home'}
              </button>
            </header>

            {view === 'dashboard' ? (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8">
                  {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4">
                      <div className={`${stat.bg} ${stat.color} p-2 sm:p-3 rounded-xl`}>
                        <stat.icon size={20} className="sm:w-[26px] sm:h-[26px]" />
                      </div>
                      <div className="overflow-hidden w-full">
                        <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mb-0.5 sm:mb-1 truncate">{stat.label}</p>
                        <h3 className="text-lg sm:text-2xl font-black text-[#1a3762]">{stat.value}</h3>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#1a3762] rounded-2xl p-4 sm:p-5 mb-8 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 lg:gap-6 shadow-xl shadow-[#1a376215]">
                  <div className="flex items-center gap-4">
                    <div className="bg-[#ff751f] p-2.5 sm:p-3 rounded-full shadow-lg shadow-orange-500/30 flex-shrink-0">
                      <TrendingUp size={20} className="text-white sm:w-[24px] sm:h-[24px]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base sm:text-lg leading-tight">Smart Routing Optimization</h4>
                      <p className="text-blue-100/70 text-xs sm:text-sm mt-1">Schedule pickups before 2:00 PM to save $12.50/package.</p>
                    </div>
                  </div>
                  <button className="w-full lg:w-auto whitespace-nowrap bg-[#ff751f] hover:bg-white hover:text-[#ff751f] text-white px-6 py-2.5 rounded-xl font-bold transition-all text-sm uppercase tracking-wider">
                    Optimize Now
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-center bg-slate-50 rounded-xl p-1 overflow-x-auto no-scrollbar">
                      {['all', 'pending', 'accepted', 'completed', 'declined'].map(tab => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-bold capitalize transition-all whitespace-nowrap ${
                            activeTab === tab ? 'bg-white text-[#1a3762] shadow-md border border-slate-100' : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                    <div className="relative w-full lg:w-72">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        placeholder="Search ID or Address..." 
                        className="pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl w-full focus:ring-2 focus:ring-[#1a3762] focus:outline-none transition-all font-medium text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1000px]">
                      <thead>
                        <tr className="bg-slate-50/80 text-[#1a3762] text-[10px] font-black uppercase tracking-widest">
                          <th className="px-6 py-5">Request ID</th>
                          <th className="px-6 py-5">Speed</th>
                          <th className="px-6 py-5">Pickup Address</th>
                          <th className="px-6 py-5">Specs</th>
                          <th className="px-6 py-5">Status</th>
                          <th className="px-6 py-5">Rider Info</th>
                          <th className="px-6 py-5">Schedule</th>
                          <th className="px-6 py-5"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredShipments.map((shipment) => (
                          <tr key={shipment.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-5 font-mono font-bold text-[#ff751f] text-sm">{shipment.id}</td>
                            <td className="px-6 py-5">
                              <div className="flex items-center gap-2">
                                {shipment.service === 'Express' ? (
                                  <div className="bg-orange-100 text-[#ff751f] p-1.5 rounded-lg"><Zap size={14} fill="currentColor" /></div>
                                ) : (
                                  <div className="bg-blue-100 text-[#1a3762] p-1.5 rounded-lg"><Clock size={14} /></div>
                                )}
                                <span className="font-bold text-[#1a3762] text-sm">{shipment.service}</span>
                              </div>
                            </td>
                            <td className="px-6 py-5">
                              <div className="flex items-center gap-2 text-[#1a3762] font-semibold text-sm">
                                <MapPin size={14} className="text-[#ff751f]" />
                                {shipment.location}
                              </div>
                            </td>
                            <td className="px-6 py-5">
                              <div className="text-sm font-semibold text-slate-700">{shipment.items} PKGS</div>
                              <div className="text-[10px] font-bold text-slate-400">{shipment.weight}</div>
                            </td>
                            <td className="px-6 py-5">
                              <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider border ${getStatusColor(shipment.status)}`}>
                                {shipment.status}
                              </span>
                            </td>
                            <td className="px-6 py-5">
                              {shipment.riderName ? (
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2 text-sm font-bold text-[#1a3762]">
                                    <User size={14} className="text-slate-400" />
                                    {shipment.riderName}
                                  </div>
                                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                                    <Phone size={12} />
                                    {shipment.riderNumber}
                                  </div>
                                </div>
                              ) : (
                                <span className="text-[10px] font-bold text-slate-300 italic uppercase tracking-wider">Unassigned</span>
                              )}
                            </td>
                            <td className="px-6 py-5">
                              <div className="text-xs font-bold text-slate-700">{shipment.date.split(' ')[0]}</div>
                              <div className="text-[10px] text-slate-400 font-medium">{shipment.date.split(' ')[1]}</div>
                            </td>
                            <td className="px-6 py-5 text-right relative">
                              <button 
                                onClick={() => setActiveMenuId(activeMenuId === shipment.id ? null : shipment.id)}
                                className="text-slate-300 hover:text-[#1a3762] p-2 transition-colors"
                              >
                                <MoreVertical size={18} />
                              </button>
                              
                              {/* Dropdown Menu */}
                              {activeMenuId === shipment.id && (
                                <div 
                                  ref={menuRef}
                                  className="absolute right-6 top-12 w-48 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 overflow-hidden"
                                >
                                  <div className="py-2">
                                    <button 
                                      onClick={() => handleComplain(shipment.id)}
                                      className="w-full px-4 py-2.5 text-left text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors"
                                    >
                                      <MessageSquareWarning size={16} className="text-slate-400" /> Complain
                                    </button>
                                    <button 
                                      onClick={() => shipment.status !== 'Completed' && handleCancel(shipment.id)}
                                      disabled={shipment.status === 'Completed'}
                                      className={`w-full px-4 py-2.5 text-left text-sm font-bold flex items-center gap-3 transition-colors ${
                                        shipment.status === 'Completed' 
                                        ? 'text-slate-300 cursor-not-allowed opacity-50' 
                                        : 'text-rose-600 hover:bg-rose-50'
                                      }`}
                                    >
                                      <XCircle size={16} /> Cancel Request
                                    </button>
                                  </div>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ) : (
              <div className="max-w-4xl mx-auto pb-10">
                <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
                  <div className="p-6 sm:p-8 bg-[#1a3762] text-white flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-6 text-center sm:text-left">
                    <div className="bg-[#ff751f] text-white p-4 rounded-2xl shadow-lg shadow-orange-900/30">
                      <Plus size={28} strokeWidth={3} />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-black">Schedule Pickup</h2>
                      <p className="text-blue-100/70 text-sm font-medium">Broadcast your shipment request to the fleet</p>
                    </div>
                  </div>

                  <form className="p-5 sm:p-8 space-y-6 sm:space-y-8 bg-white">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                      <div className="space-y-3">
                        <label className="text-sm font-bold text-[#1a3762] flex items-center gap-2">
                          <MapPin size={16} /> Pickup Point
                        </label>
                        <select className="w-full bg-white border border-slate-200 p-3.5 rounded-xl font-semibold focus:ring-2 focus:ring-[#ff751f] focus:outline-none transition-all text-sm">
                          <option>Main Warehouse (Bay 4)</option>
                          <option>Regional Hub - West</option>
                          <option>City Outlet A</option>
                        </select>
                      </div>

                      <div className="space-y-3">
                        <label className="text-sm font-bold text-[#1a3762] flex items-center gap-2">
                          <Zap size={16} /> Service Speed
                        </label>
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => setServiceType('regular')}
                            className={`flex-1 py-3.5 rounded-xl font-bold transition-all border-2 flex items-center justify-center gap-2 text-xs sm:text-sm ${
                              serviceType === 'regular'
                              ? 'bg-white border-[#ff751f] text-[#ff751f] shadow-lg shadow-orange-100'
                              : 'bg-white border-slate-200 text-slate-500'
                            }`}
                          >
                            <Clock size={16} /> Regular
                          </button>
                          <button
                            type="button"
                            onClick={() => setServiceType('express')}
                            className={`flex-1 py-3.5 rounded-xl font-bold transition-all border-2 flex items-center justify-center gap-2 text-xs sm:text-sm ${
                              serviceType === 'express'
                              ? 'bg-[#ff751f] border-[#ff751f] text-white shadow-lg shadow-orange-200'
                              : 'bg-white border-slate-200 text-slate-500'
                            }`}
                          >
                            <Zap size={16} /> Express
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:p-6 bg-white rounded-2xl border border-dashed border-slate-300 space-y-6">
                      <h3 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-[#ff751f] flex items-center gap-2">
                        <Package size={16} /> Load Details
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Parcel</label>
                          <input type="number" placeholder="1" className="w-full bg-white border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-[#1a3762] focus:outline-none font-bold text-sm" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Weight (kg)</label>
                          <input type="text" placeholder="0.00" className="w-full bg-white border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-[#1a3762] focus:outline-none font-bold text-sm" />
                        </div>
                        <div className={`space-y-2 transition-opacity ${serviceType === 'express' ? 'opacity-50' : ''}`}>
                          <label className="text-[10px] font-bold text-slate-500 uppercase flex items-center justify-between tracking-widest">
                            Ready By
                            {serviceType === 'express' && <span className="text-[8px] text-[#ff751f] font-black italic">ASAP</span>}
                          </label>
                          <input 
                            type="time" 
                            disabled={serviceType === 'express'}
                            className="w-full bg-white border border-slate-200 p-3 rounded-xl font-bold focus:ring-2 focus:ring-[#1a3762] focus:outline-none text-sm disabled:bg-slate-50 disabled:cursor-not-allowed"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-bold text-[#1a3762]">Instructions for Driver</label>
                      <textarea 
                        placeholder="e.g. Access code 1234..."
                        rows={3}
                        className="w-full bg-white border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-[#ff751f] focus:outline-none font-medium text-sm"
                      ></textarea>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-slate-100">
                      <div className="flex items-center gap-3 text-[#1a3762]/60 font-medium text-xs bg-blue-50/50 px-4 py-2 rounded-lg text-center sm:text-left">
                        <AlertCircle size={16} className="hidden sm:block" />
                        <p>Insurance covers up to $10,000</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <button 
                          type="button" 
                          onClick={() => setView('dashboard')}
                          className="w-full sm:w-auto px-8 py-3.5 border-2 border-slate-200 text-slate-500 rounded-2xl hover:bg-slate-50 font-bold transition-all text-sm order-2 sm:order-1"
                        >
                          Cancel
                        </button>
                        <button 
                          type="button"
                          onClick={() => setView('dashboard')}
                          className="w-full sm:w-auto px-12 py-3.5 bg-[#ff751f] text-white rounded-2xl hover:bg-[#e66a1c] font-black shadow-xl shadow-orange-200 transition-all uppercase tracking-widest text-sm order-1 sm:order-2"
                        >
                          Book Pickup
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
