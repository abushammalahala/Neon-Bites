import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Truck, 
  Utensils, 
  Star, 
  ShoppingBag, 
  MapPin, 
  CheckCircle, 
  AlertCircle,
  LayoutDashboard,
  ReceiptText,
  UtensilsCrossed,
  BarChart3,
  Users,
  Settings
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col min-w-0 overflow-hidden"
    >
      <div className="flex-1 overflow-y-auto p-8">
        <div className="flex flex-col gap-1 mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-100 uppercase">Live Overview</h2>
          <p className="text-slate-400 text-sm">Real-time metrics for today, March 4th</p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface-dark border border-primary/20 rounded-xl p-5 flex flex-col gap-3 relative overflow-hidden group hover:border-primary/40 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingUp className="size-16 text-primary" />
            </div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">Today's Revenue</p>
            <p className="text-3xl font-bold text-slate-100 tracking-tight neon-text-primary">$4,820.50</p>
            <div className="flex items-center gap-1.5 mt-1">
              <TrendingUp className="size-4 text-primary" />
              <span className="text-primary text-xs font-semibold">+12.5%</span>
              <span className="text-slate-500 text-xs">vs yesterday</span>
            </div>
          </div>

          <div className="bg-surface-dark border border-accent/20 rounded-xl p-5 flex flex-col gap-3 relative overflow-hidden group hover:border-accent/40 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Truck className="size-16 text-accent" />
            </div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">Active Orders</p>
            <p className="text-3xl font-bold text-slate-100 tracking-tight neon-text-accent">24</p>
            <div className="flex items-center gap-1.5 mt-1">
              <AlertCircle className="size-4 text-accent" />
              <span className="text-accent text-xs font-semibold">5 pending delivery</span>
            </div>
          </div>

          <div className="bg-surface-dark border border-primary/20 rounded-xl p-5 flex flex-col gap-3 relative overflow-hidden group hover:border-primary/40 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Utensils className="size-16 text-primary" />
            </div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">Completed Today</p>
            <p className="text-3xl font-bold text-slate-100 tracking-tight">156</p>
            <div className="flex items-center gap-1.5 mt-1">
              <TrendingUp className="size-4 text-primary" />
              <span className="text-primary text-xs font-semibold">+8.2%</span>
              <span className="text-slate-500 text-xs">vs average</span>
            </div>
          </div>

          <div className="bg-surface-dark border border-primary/20 rounded-xl p-5 flex flex-col gap-3 relative overflow-hidden group hover:border-primary/40 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Star className="size-16 text-primary" />
            </div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">Avg Rating</p>
            <p className="text-3xl font-bold text-slate-100 tracking-tight">4.8</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-slate-400 text-xs font-semibold">No change</span>
              <span className="text-slate-500 text-xs">this week</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Area */}
          <div className="lg:col-span-2 bg-surface-dark border border-primary/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-100 tracking-wide uppercase">Sales Trend</h3>
              <select className="bg-bg-dark border border-primary/30 text-slate-300 text-sm rounded-lg py-1 px-3 focus:ring-primary focus:border-primary">
                <option>Last 7 Days</option>
                <option>This Month</option>
              </select>
            </div>
            <div className="relative h-64 w-full">
              {/* Simulated Chart */}
              <div className="absolute inset-0 flex items-end justify-between px-2">
                <div className="w-1/12 bg-primary/20 rounded-t-sm h-[40%] relative group"></div>
                <div className="w-1/12 bg-primary/20 rounded-t-sm h-[55%] relative group"></div>
                <div className="w-1/12 bg-primary/20 rounded-t-sm h-[45%] relative group"></div>
                <div className="w-1/12 bg-primary/40 rounded-t-sm h-[70%] border-t border-primary relative group"></div>
                <div className="w-1/12 bg-accent/40 rounded-t-sm h-[90%] border-t border-accent relative group"></div>
                <div className="w-1/12 bg-primary/20 rounded-t-sm h-[60%] relative group"></div>
                <div className="w-1/12 bg-primary/20 rounded-t-sm h-[80%] relative group"></div>
              </div>
              {/* Line overlay */}
              <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <path 
                  className="opacity-50" 
                  d="M 10 160 L 90 110 L 170 140 L 250 60 L 330 20 L 410 100 L 490 40" 
                  fill="none" 
                  stroke="#0df20d" 
                  strokeWidth="2"
                ></path>
              </svg>
            </div>
            <div className="flex justify-between mt-4 px-2 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>

          {/* Recent Orders List */}
          <div className="bg-surface-dark border border-primary/20 rounded-xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-100 tracking-wide uppercase">Recent Orders</h3>
              <a className="text-primary text-sm hover:underline" href="#">View All</a>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto pr-2">
              {/* Order Item */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-bg-dark border border-primary/10 hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                    <ShoppingBag className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">#ORD-9021</p>
                    <p className="text-xs text-slate-500">2 items • Delivery</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-200">$42.50</p>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-accent/20 text-accent border border-accent/20 mt-1 uppercase">Preparing</span>
                </div>
              </div>
              {/* Order Item */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-bg-dark border border-primary/10 hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">#ORD-9020</p>
                    <p className="text-xs text-slate-500">1 item • Pickup</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-200">$18.00</p>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-primary/20 text-primary border border-primary/20 mt-1 uppercase">Ready</span>
                </div>
              </div>
              {/* Order Item */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-bg-dark border border-primary/10 hover:border-primary/30 transition-colors opacity-70">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400">
                    <CheckCircle className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">#ORD-9019</p>
                    <p className="text-xs text-slate-500">4 items • Dine-in</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-200">$112.40</p>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-400 border border-slate-700 mt-1 uppercase">Completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
