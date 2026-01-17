import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, Share2 } from 'lucide-react';

const freightData = [
  { month: 'Jan', rate: 4000, volume: 2400 },
  { month: 'Feb', rate: 3000, volume: 1398 },
  { month: 'Mar', rate: 2000, volume: 9800 },
  { month: 'Apr', rate: 2780, volume: 3908 },
  { month: 'May', rate: 1890, volume: 4800 },
  { month: 'Jun', rate: 2390, volume: 3800 },
];

const fuelData = [
  { name: 'Marine Fuel', value: 45 },
  { name: 'Aviation Fuel', value: 30 },
  { name: 'Diesel', value: 25 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

const MarketData = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
           <h1 className="text-4xl font-display font-bold text-brand-900 mb-2">Market Intelligence</h1>
           <p className="text-slate-600">Vital statistics and daily updated indices for informed decision making.</p>
        </div>
        <div className="flex gap-2">
            <button className="flex items-center gap-2 border border-slate-300 text-slate-600 px-4 py-2 rounded hover:bg-slate-50">
                <Share2 size={16} /> Share
            </button>
            <button className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded hover:bg-brand-700">
                <Download size={16} /> Export Report
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Freight Rates */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg mb-6 text-slate-800 border-l-4 border-brand-500 pl-3">Global Freight Index (Spot)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={freightData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="rate" stroke="#2563eb" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Volume */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg mb-6 text-slate-800 border-l-4 border-brand-accent pl-3">Cargo Volume (TEU - Thousands)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={freightData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="volume" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Fuel Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <h3 className="font-bold text-lg mb-6 text-slate-800 border-l-4 border-green-500 pl-3">Operational Cost Distribution</h3>
             <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={fuelData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {fuelData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
             </div>
        </div>

        {/* Text Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-brand-50 p-6 rounded-xl border border-brand-100 flex flex-col justify-center">
                <span className="text-slate-500 text-sm font-medium uppercase tracking-wider">Bunker Adjustment Factor</span>
                <span className="text-4xl font-bold text-brand-900 mt-2">$425.00</span>
                <span className="text-green-600 text-sm font-bold mt-1">▼ 1.2% this week</span>
            </div>
            <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 flex flex-col justify-center">
                <span className="text-slate-500 text-sm font-medium uppercase tracking-wider">Air Cargo Capacity</span>
                <span className="text-4xl font-bold text-brand-900 mt-2">88.5%</span>
                <span className="text-red-600 text-sm font-bold mt-1">▲ High Demand</span>
            </div>
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col justify-center col-span-1 sm:col-span-2">
                <h4 className="font-bold text-slate-800 mb-2">Analyst Note</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                    "Current trends suggest a stabilization of ocean freight rates moving into Q3. However, air freight remains volatile due to fluctuating fuel costs and e-commerce demand spikes."
                </p>
                <div className="mt-4 flex items-center gap-2">
                    <img src="https://picsum.photos/32/32?random=1" alt="Analyst" className="w-8 h-8 rounded-full" />
                    <span className="text-xs font-bold text-slate-500">Dr. S. Chen, Senior Logistics Analyst</span>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default MarketData;