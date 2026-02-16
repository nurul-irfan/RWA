import { Building2, TrendingUp, Coins, Calendar } from "lucide-react";

const portfolioStats = [
  { label: "Total Invested", value: "$12,450.00", icon: Coins, change: "+12.4%" },
  { label: "Current Value", value: "$14,230.50", icon: TrendingUp, change: "+14.3%" },
  { label: "Properties", value: "4", icon: Building2, change: null },
  { label: "Rental Income", value: "$1,245.00", icon: Calendar, change: "+8.2%" },
];

const investments = [
  {
    id: 1,
    property: "Palm Haven Airbnb",
    location: "Florida, USA",
    tokens: 25,
    invested: "$3,125.00",
    currentValue: "$3,562.50",
    apy: "12.4%",
    status: "Active",
  },
  {
    id: 2,
    property: "Falling View Airbnb",
    location: "Pennsylvania, USA",
    tokens: 20,
    invested: "$2,800.00",
    currentValue: "$3,150.00",
    apy: "13.1%",
    status: "Active",
  },
  {
    id: 3,
    property: "Luxe Glendale Villa",
    location: "Arizona, USA",
    tokens: 30,
    invested: "$4,200.00",
    currentValue: "$4,850.00",
    apy: "14.2%",
    status: "Active",
  },
  {
    id: 4,
    property: "Downtown Loft",
    location: "New York, USA",
    tokens: 15,
    invested: "$2,325.00",
    currentValue: "$2,668.00",
    apy: "11.8%",
    status: "Active",
  },
];

const UserPortfolio = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8">
      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {portfolioStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] to-[#0b0816] p-6 shadow-[0_0_50px_-20px_rgba(147,51,234,0.3)]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                  <Icon className="w-5 h-5 text-purple-400" />
                </div>
                <span className="text-sm text-white/60">
                  {stat.label}
                </span>
              </div>

              <div className="flex items-end justify-between">
                <span className="text-2xl font-bold text-white">
                  {stat.value}
                </span>
                {stat.change && (
                  <span className="text-sm text-green-400">
                    {stat.change}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= TABLE ================= */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-8  hidden lg:block">
        <h2 className="text-2xl font-bold text-white mb-8">
          My Investments
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-white/10">
                {["Property", "Tokens", "Invested", "Current Value", "APY", "Status"].map(
                  (h) => (
                    <th
                      key={h}
                      className="text-left py-4 px-4 text-sm font-medium text-white/50"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {investments.map((inv) => (
                <tr
                  key={inv.id}
                  className="border-b border-white/5 hover:bg-white/5 transition"
                >
                  <td className="py-5 px-4">
                    <p className="font-medium text-white">{inv.property}</p>
                    <p className="text-sm text-white/40">{inv.location}</p>
                  </td>
                  <td className="py-5 px-4 text-white">{inv.tokens}</td>
                  <td className="py-5 px-4 text-white">{inv.invested}</td>
                  <td className="py-5 px-4 text-purple-400">
                    {inv.currentValue}
                  </td>
                  <td className="py-5 px-4 text-green-400">{inv.apy}</td>
                  <td className="py-5 px-4">
                    <span className="px-3 py-1 rounded-full text-xs bg-green-400/20 text-green-400">
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="space-y-4 lg:hidden">
        <h2 className="text-2xl font-bold text-white">
          My Investments
        </h2>

        {investments.map((inv) => (
          <div
            key={inv.id}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] to-[#0b0816] p-6 space-y-4"
          >
            <div>
              <p className="font-semibold text-white">{inv.property}</p>
              <p className="text-sm text-white/40">{inv.location}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-white/50">Tokens</p>
                <p className="text-white">{inv.tokens}</p>
              </div>
              <div>
                <p className="text-white/50">APY</p>
                <p className="text-green-400">{inv.apy}</p>
              </div>
              <div>
                <p className="text-white/50">Invested</p>
                <p className="text-white">{inv.invested}</p>
              </div>
              <div>
                <p className="text-white/50">Current</p>
                <p className="text-purple-400">{inv.currentValue}</p>
              </div>
            </div>

            <span className="inline-block px-3 py-1 rounded-full text-xs bg-green-400/20 text-green-400">
              {inv.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserPortfolio;
