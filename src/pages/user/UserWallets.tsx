import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const UserWallets = () => {
  const walletAddress =
    "0xf70d72915aC4ec8950fAac1781Ba919687AFf543";

  const handleChangeWallet = () => {
    toast({
      title: "Dev Mode",
      description: "Wallet change is for demonstration purposes only.",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-8 ">
        <h1 className="text-2xl font-bold text-white mb-10">
          Wallets
        </h1>

        <div className="space-y-6">
          {/* Connected Wallet */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/50 mb-2">
              Connected Wallet
            </p>
            <p className="font-mono text-white break-all text-sm">
              {walletAddress}
            </p>
          </div>

          {/* Change Wallet */}
          <Button
            type="button"
            onClick={handleChangeWallet}
            className="h-14 w-full rounded-xl border border-white/10 bg-white/5 text-white opacity-60 hover:opacity-80"
          >
            <span className="mr-2">⟳</span>
            Change Wallet
          </Button>

          {/* Status */}
          <p className="text-sm text-purple-400">
            You are already connected with a self-custodial wallet
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserWallets;
