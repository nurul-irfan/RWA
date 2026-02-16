import AdminLayout from '@/components/admin/AdminLayout';
import { Coins, Lock, Unlock, TrendingUp, DollarSign } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const tokenStats = [
  { label: 'Total Token Supply', value: '10,000,000', icon: Coins },
  { label: 'Tokens Sold', value: '7,850,000', icon: TrendingUp },
  { label: 'Tokens Available', value: '2,150,000', icon: DollarSign },
  { label: 'Price per Token', value: '$250', icon: DollarSign },
];

const AdminTokens = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Token Management</h1>
          <p className="text-muted-foreground">Manage platform tokens and supply</p>
        </div>

        {/* Token Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {tokenStats.map((stat, index) => (
            <div key={index} className="admin-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-muted-foreground text-sm">{stat.label}</span>
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Token Actions */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Lock/Unlock Tokens */}
          <div className="admin-card">
            <h3 className="font-semibold text-white mb-6">Token Controls</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Lock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Locked Tokens</p>
                    <p className="text-sm text-muted-foreground">Currently locked for vesting</p>
                  </div>
                </div>
                <span className="text-xl font-bold text-white">1,500,000</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Unlock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Unlocked Tokens</p>
                    <p className="text-sm text-muted-foreground">Available for distribution</p>
                  </div>
                </div>
                <span className="text-xl font-bold text-white">650,000</span>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => toast({ title: "Dev Mode", description: "Token locking not available in dev." })}
                  className="btn-outline-glow flex-1 flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Lock Tokens
                </button>
                <button
                  onClick={() => toast({ title: "Dev Mode", description: "Token unlocking not available in dev." })}
                  className="btn-wallet flex-1 flex items-center justify-center gap-2"
                >
                  <Unlock className="w-4 h-4" />
                  Unlock Tokens
                </button>
              </div>
            </div>
          </div>

          {/* Token Distribution */}
          <div className="admin-card">
            <h3 className="font-semibold text-white mb-6">Token Distribution</h3>
            <div className="space-y-4">
              {[
                { name: 'Palm Haven Airbnb', allocated: 1000, sold: 650, color: 'primary' },
                { name: 'Falling View Airbnb', allocated: 800, sold: 600, color: 'accent' },
                { name: 'Lakeview Bungalow', allocated: 600, sold: 600, color: 'primary' },
                { name: 'Luxe Airbnb in Glendale', allocated: 900, sold: 900, color: 'accent' },
              ].map((property, index) => (
                <div key={index} className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">{property.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {property.sold} / {property.allocated}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full ${property.color === 'accent' ? 'bg-accent' : 'bg-primary'}`}
                      style={{ width: `${(property.sold / property.allocated) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminTokens;
