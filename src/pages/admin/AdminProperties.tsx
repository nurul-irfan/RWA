import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { properties } from "@/data/mockData";
import { Search, Plus, Edit, Eye, MoreVertical, X } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const AdminProperties = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredProperties = properties.filter(
    (property) =>
      property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return <span className="status-badge status-open">Open</span>;
      case "rented":
        return <span className="status-badge status-rented">Rented</span>;
      case "sold":
        return (
          <span className="status-badge bg-orange-500/20 text-orange-400">
            Sold Out
          </span>
        );
    }
  };

  console.log(getStatusBadge,);
  

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">
              Property Management
            </h1>
            <p className="text-muted-foreground">
              Manage your listed properties
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-wallet flex items-center gap-2 w-fit"
          >
            <Plus className="w-4 h-4" />
            Add Property
          </button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search properties..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-glass pl-12"
          />
        </div>

        {/* Properties Table */}
        <div className="admin-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Property
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Location
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Token Price
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    APY
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Funded
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProperties.map((property) => (
                  <tr key={property.id} className="table-row">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={property.image}
                          alt={property.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <span className="font-medium text-white">
                          {property.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {property.city}
                    </td>
                    <td className="py-4 px-4">
                      {getStatusBadge(property.status)}
                    </td>
                    <td className="py-4 px-4 text-white">
                      ${property.tokenPrice}
                    </td>
                    <td className="py-4 px-4 text-primary">{property.apy}%</td>
                    <td className="py-4 px-4">
                      <div className="w-24">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-white">
                            {property.fundedPercent}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${property.fundedPercent}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            toast({
                              title: "Dev Mode",
                              description: "View action not available in Dev.",
                            })
                          }
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                        >
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <button
                          onClick={() =>
                            toast({
                              title: "Dev Mode",
                              description: "Edit action not available in Dev.",
                            })
                          }
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                        >
                          <Edit className="w-4 h-4 text-muted-foreground" />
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

        {/* Add Property Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowAddModal(false)}
            />
            <div className="glass-card p-6 w-full max-w-2xl relative z-10 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-bold text-white">
                  Add New Property
                </h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Property Name
                    </label>
                    <input
                      type="text"
                      className="input-glass"
                      placeholder="Enter property name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      className="input-glass"
                      placeholder="City, State, Country"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Description
                  </label>
                  <textarea
                    className="input-glass min-h-[100px]"
                    placeholder="Property description..."
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Token Price ($)
                    </label>
                    <input
                      type="number"
                      className="input-glass"
                      placeholder="250"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Total Tokens
                    </label>
                    <input
                      type="number"
                      className="input-glass"
                      placeholder="1000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      APY (%)
                    </label>
                    <input
                      type="number"
                      className="input-glass"
                      placeholder="12.5"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Bedrooms
                    </label>
                    <input
                      type="number"
                      className="input-glass"
                      placeholder="3"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Bathrooms
                    </label>
                    <input
                      type="number"
                      className="input-glass"
                      placeholder="2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Area (sq ft)
                    </label>
                    <input
                      type="number"
                      className="input-glass"
                      placeholder="2000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Status
                  </label>
                  <select className="input-glass">
                    <option value="open">Open</option>
                    <option value="rented">Fully Rented</option>
                    <option value="sold">Sold Out</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Property Images
                  </label>
                  <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <p className="text-muted-foreground">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      PNG, JPG up to 10MB
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="btn-outline-glow"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toast({
                        title: "Dev Mode",
                        description: "Property creation not available in Dev.",
                      });
                      setShowAddModal(false);
                    }}
                    className="btn-wallet"
                  >
                    Save Property
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminProperties;
