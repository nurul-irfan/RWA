import React, { useState } from "react";
import {
  Send,
  ArrowDownLeft,
  ArrowLeftRight,
  CreditCard,
  ChevronDown,
  Check,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";

const tokens = [
  {
    symbol: "USDC",
    name: "USD Coin",
    image: "/coin/usdc.png",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    image: "/coin/eth.png",
  },
];

export default function UserFunds() {
  const [selectedToken, setSelectedToken] = useState(tokens[0]);

  const handleAction = (action: string) => {
    toast({
      title: `${action} Initialized`,
      description: `Opening ${action} for ${selectedToken.symbol}`,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-10">
      {/* ================= BALANCE CARD ================= */}
      <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-10 ">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          {/* LEFT */}
          <div>
            <h2 className="text-lg font-medium text-white mb-10">My Balance</h2>

            <p className="text-xs uppercase tracking-widest text-white/50 mb-3">
              Total Value
            </p>

            <h1 className="text-5xl font-bold tracking-tight text-white">
              $0.01
            </h1>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-end gap-5">
            {/* ADDRESS */}
            <button
              onClick={() => {
                navigator.clipboard.writeText(
                  "0xf70d72915aC4ec8950fAac1781Ba919687AFf543"
                );
                toast({ title: "Address copied" });
              }}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono text-white/60 hover:bg-white/10 transition"
            >
              0xf70d…f543
              <Copy className="w-3.5 h-3.5" />
            </button>

            {/* TOKEN DROPDOWN */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-48 justify-between rounded-2xl border border-white/10 bg-[#1c1633] px-4 py-6 hover:bg-white/10"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedToken.image}
                      alt={selectedToken.symbol}
                      className="h-7 w-7 rounded-full"
                    />
                    <span className="font-semibold text-white">
                      {selectedToken.symbol}
                    </span>
                  </div>
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-48 rounded-2xl border border-white/10 bg-[#1c1633] p-1 text-white shadow-xl">
                {tokens.map((token) => (
                  <DropdownMenuItem
                    key={token.symbol}
                    onClick={() => setSelectedToken(token)}
                    className="flex justify-between items-center rounded-xl px-3 py-2 hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={token.image}
                        alt={token.symbol}
                        className="h-5 w-5 rounded-full"
                      />
                      {token.symbol}
                    </div>
                    {token.symbol === selectedToken.symbol && (
                      <Check className="h-4 w-4 text-purple-400" />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-12 flex flex-wrap gap-4">
          {[
            { label: "Send", icon: Send },
            { label: "Receive", icon: ArrowDownLeft },
            { label: "Bridge", icon: ArrowLeftRight },
          ].map(({ label, icon: Icon }) => (
            <Button
              key={label}
              onClick={() => handleAction(label)}
              className="h-14 rounded-xl btn-wallet px-8 font-semibold text-black hover:opacity-90 active:scale-95"
            >
              <Icon className="mr-2 h-4 w-4 stroke-[2.5]" />
              {label}
            </Button>
          ))}

          <Button
            disabled
            className="h-14 rounded-xl border border-white/10 bg-white/5 px-8 text-white/40"
          >
            <CreditCard className="mr-2 h-4 w-4" />
            Buy
          </Button>
        </div>
      </div>

      {/* ================= HOLDINGS ================= */}
      <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] to-[#0b0816] p-10 min-h-[260px] flex flex-col justify-center items-center">
        <h3 className="absolute top-8 left-8 text-xl font-semibold text-white">
          Holdings
        </h3>

        <div className="flex flex-col items-center gap-4 text-white/50">
          <div className="h-14 w-14 rounded-full border border-dashed border-white/30 flex items-center justify-center text-xl">
            ∅
          </div>
          <p className="text-sm">No holdings found.</p>
        </div>
      </div>
    </div>
  );
}
