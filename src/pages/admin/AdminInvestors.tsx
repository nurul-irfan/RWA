import { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { investors } from '@/data/mockData';
import { Search, Eye, MoreVertical, UserCheck, UserX } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const AdminInvestors = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInvestors = investors.filter((investor) =>
    investor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    investor.walletAddress.toLowerCase().includes(searchTerm.toLowerCase())
  );

  

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Investor Management</h1>
          <p className="text-muted-foreground">View and manage platform investors</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="admin-card">
            <p className="text-muted-foreground text-sm mb-2">Total Investors</p>
            <p className="text-3xl font-bold text-white">6,200</p>
          </div>
          <div className="admin-card">
            <p className="text-muted-foreground text-sm mb-2">Active Investors</p>
            <p className="text-3xl font-bold text-accent">5,847</p>
          </div>
          <div className="admin-card">
            <p className="text-muted-foreground text-sm mb-2">Total Invested</p>
            <p className="text-3xl font-bold gradient-text">$8.5M</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search investors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-glass pl-12"
          />
        </div>

        {/* Investors Table */}
        <div className="admin-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Investor</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Wallet Address</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Invested Amount</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Properties</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvestors.map((investor) => (
                  <tr key={investor.id} className="table-row">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="text-primary font-semibold">{investor.name[0]}</span>
                        </div>
                        <span className="font-medium text-white">{investor.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground font-mono text-sm">
                      {investor.walletAddress}
                    </td>
                    <td className="py-4 px-4 text-white font-medium">
                      ${investor.investedAmount.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-white">{investor.propertiesCount}</td>
                    <td className="py-4 px-4">
                      {investor.status === 'active' ? (
                        <span className="flex items-center gap-1 text-accent text-sm">
                          <UserCheck className="w-4 h-4" />
                          Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-muted-foreground text-sm">
                          <UserX className="w-4 h-4" />
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toast({ title: "Dev Mode", description: "View action not available in Dev." })}
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                        >
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                          <MoreVertical className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminInvestors;
