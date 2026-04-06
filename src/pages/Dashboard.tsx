import { motion } from 'motion/react';
import { Activity, Users, DollarSign, BarChart3, Bell, Search, Settings, LogOut, Hexagon } from 'lucide-react';
import { useState } from 'react';

export default function Dashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-fuchsia-900/20 via-black to-black z-0"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl relative z-10"
        >
          <div className="flex flex-col items-center mb-8">
            <Hexagon className="w-12 h-12 text-fuchsia-500 mb-4" />
            <h2 className="text-2xl font-bold">Client Portal</h2>
            <p className="text-gray-400 text-sm mt-2">Sign in to access your dashboard</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Email</label>
              <input 
                type="email" 
                defaultValue="client@velocity.com"
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Password</label>
              <input 
                type="password" 
                defaultValue="password123"
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>
            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300">
              Access Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Welcome back, Client</h1>
            <p className="text-gray-400">Here's what's happening with your projects today.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-cyan-400 w-64"
              />
            </div>
            <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-fuchsia-500 rounded-full"></span>
            </button>
            <button 
              onClick={() => setIsLoggedIn(false)}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Total Views', value: '124.5K', icon: <Activity />, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
            { title: 'Active Users', value: '8,234', icon: <Users />, color: 'text-fuchsia-400', bg: 'bg-fuchsia-400/10' },
            { title: 'Revenue', value: '$45,231', icon: <DollarSign />, color: 'text-green-400', bg: 'bg-green-400/10' },
            { title: 'Conversion', value: '4.3%', icon: <BarChart3 />, color: 'text-purple-400', bg: 'bg-purple-400/10' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400 font-medium">{stat.title}</h3>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.bg} ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-green-400 flex items-center">↑ 12%</span>
                <span className="text-gray-500 ml-2">vs last month</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Area (Mock) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm min-h-[400px] flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">Traffic Overview</h3>
              <select className="bg-black/50 border border-white/10 rounded-lg px-3 py-1 text-sm text-gray-300 outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Year</option>
              </select>
            </div>
            
            <div className="flex-1 relative w-full flex items-end justify-between gap-2 pt-10">
              {/* Mock Bar Chart */}
              {[40, 70, 45, 90, 65, 85, 100].map((height, i) => (
                <div key={i} className="w-full flex flex-col items-center gap-2 group">
                  <div className="w-full bg-white/5 rounded-t-md relative overflow-hidden h-full flex items-end">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                      className="w-full bg-gradient-to-t from-cyan-500/50 to-fuchsia-500 rounded-t-md group-hover:opacity-80 transition-opacity"
                    ></motion.div>
                  </div>
                  <span className="text-xs text-gray-500">Day {i+1}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">Recent Activity</h3>
              <button className="text-sm text-cyan-400 hover:underline">View All</button>
            </div>
            
            <div className="space-y-6">
              {[
                { title: 'New user registered', time: '2 mins ago', color: 'bg-blue-500' },
                { title: 'Server deployment successful', time: '1 hour ago', color: 'bg-green-500' },
                { title: 'Payment received ($450)', time: '3 hours ago', color: 'bg-fuchsia-500' },
                { title: 'Database backup completed', time: '5 hours ago', color: 'bg-cyan-500' },
                { title: 'New support ticket #1024', time: '1 day ago', color: 'bg-yellow-500' },
              ].map((activity, i) => (
                <div key={i} className="flex gap-4">
                  <div className="relative mt-1">
                    <div className={`w-3 h-3 rounded-full ${activity.color} shadow-[0_0_10px_currentColor]`}></div>
                    {i !== 4 && <div className="absolute top-3 left-1.5 w-px h-8 bg-white/10"></div>}
                  </div>
                  <div>
                    <p className="text-sm text-gray-200">{activity.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
