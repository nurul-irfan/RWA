import AdminLayout from '@/components/admin/AdminLayout';
import { Building2, DollarSign, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { platformStats } from '@/data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const investmentData = [
  { month: 'Jan', value: 850000 },
  { month: 'Feb', value: 920000 },
  { month: 'Mar', value: 1100000 },
  { month: 'Apr', value: 1250000 },
  { month: 'May', value: 1400000 },
  { month: 'Jun', value: 1580000 },
];

const propertyStatusData = [
  { name: 'Open', value: 8, color: '#00FAAF' },
  { name: 'Rented', value: 25, color: '#8B5CF6' },
  { name: 'Sold Out', value: 15, color: '#F97316' },
];


const AdminDashboard = () => {


  const stats = [
    {
      title: 'Total Properties',
      value: platformStats.propertiesListed,
      change: '+3',
      isPositive: true,
      icon: Building2,
      color: 'primary',
    },

    {
      title: 'Total Investment Value',
      value: `$${(platformStats.totalInvestmentValue / 1000000).toFixed(1)}M`,
      change: '+12%',
      isPositive: true,
      icon: DollarSign,
      color: 'accent',
    },
    {
      title: 'Total Investors',
      value: platformStats.totalInvestors.toLocaleString(),
      change: '+248',
      isPositive: true,
      icon: Users,
      color: 'primary',
    },

    {
      title: 'Monthly Rental Income',
      value: `$${(platformStats.monthlyRentalIncome / 1000).toFixed(0)}K`,
      change: '+5%',
      isPositive: true,
      icon: TrendingUp,
      color: 'accent',
    },

  ];


  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening with your platform.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="admin-card">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${stat.color === 'accent' ? 'bg-accent/10' : 'bg-primary/10'} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color === 'accent' ? 'text-accent' : 'text-primary'}`} />
                </div>
                <div className={`flex items-center gap-1 text-sm ${stat.isPositive ? 'text-accent' : 'text-destructive'}`}>
                  {stat.isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Investment Volume Chart */}
          <div className="admin-card">
            <h3 className="font-semibold text-white mb-6">Investment Volume</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={investmentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey="month" stroke="#9CA3AF" fontSize={12} />
                  <YAxis stroke="#9CA3AF" fontSize={12} tickFormatter={(value) => `$${value / 1000}K`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                    }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Investment']}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#8B5CF6"
                    strokeWidth={3}
                    dot={{ fill: '#8B5CF6', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Property Status Chart */}
          <div className="admin-card">
            <h3 className="font-semibold text-white mb-6">Property Status</h3>
            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={propertyStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {propertyStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4">
              {propertyStatusData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted-foreground">{item.name} ({item.value})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="admin-card">
          <h3 className="font-semibold text-white mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'New investment', property: 'Palm Haven Airbnb', amount: '$2,500', time: '5 min ago' },
              { action: 'Rental distributed', property: 'Falling View Airbnb', amount: '$3,600', time: '1 hour ago' },
              { action: 'New investor', property: 'Lakeview Bungalow', amount: '$1,000', time: '2 hours ago' },
              { action: 'Property sold out', property: 'Luxe Airbnb in Glendale', amount: '$225,000', time: '5 hours ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.property}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">{activity.amount}</p>
                  <p className="text-sm text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
