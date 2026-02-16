import AdminLayout from "@/components/admin/AdminLayout";
import { rentalIncomes } from "@/data/mockData";
import { DollarSign, CheckCircle, Clock, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const AdminRentalIncome = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">
            Rental Income
          </h1>
          <p className="text-muted-foreground">
            Manage and distribute rental income to investors
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-primary" />
              </div>
              <span className="text-muted-foreground text-sm">
                Total Monthly Rent
              </span>
            </div>
            <p className="text-2xl font-bold text-white">$156,000</p>
          </div>
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-accent" />
              </div>
              <span className="text-muted-foreground text-sm">
                Distributed This Month
              </span>
            </div>
            <p className="text-2xl font-bold text-accent">$142,300</p>
          </div>
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-400" />
              </div>
              <span className="text-muted-foreground text-sm">
                Pending Distribution
              </span>
            </div>
            <p className="text-2xl font-bold text-orange-400">$13,700</p>
          </div>
        </div>

        {/* Rental Income Table */}
        <div className="admin-card overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-white">Income Distribution</h3>
            <button
              onClick={() =>
                toast({
                  title: "Dev Mode",
                  description: "Distribution not available in Dev.",
                })
              }
              className="btn-wallet flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Distribute All Pending
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Property
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Monthly Rent
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Distributed
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Distribution Date
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {rentalIncomes.map((income) => (
                  <tr key={income.id} className="table-row">
                    <td className="py-4 px-4 font-medium text-white">
                      {income.propertyName}
                    </td>
                    <td className="py-4 px-4 text-white">
                      ${income.monthlyRent.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-white">
                      {income.distributedAmount > 0
                        ? `$${income.distributedAmount.toLocaleString()}`
                        : "-"}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {income.distributionDate}
                    </td>
                    <td className="py-4 px-4">
                      {income.status === "distributed" ? (
                        <span className="flex items-center gap-1 text-accent text-sm">
                          <CheckCircle className="w-4 h-4" />
                          Distributed
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-orange-400 text-sm">
                          <Clock className="w-4 h-4" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      {income.status === "pending" && (
                        <button
                          onClick={() =>
                            toast({
                              title: "Dev Mode",
                              description: "Distribution not available in Dev.",
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-primary/20 text-primary text-sm font-medium hover:bg-primary/30 transition-colors"
                        >
                          Distribute
                        </button>
                      )}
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

export default AdminRentalIncome;
