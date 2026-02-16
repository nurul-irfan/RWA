import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, UserPlus, Gift, Copy, Share2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const referralSteps = [
  {
    icon: MessageSquare,
    title: "Send",
    description: "Send your referral code to your friends.",
  },
  {
    icon: UserPlus,
    title: "Register",
    description: "Let them register using your referral code.",
  },
  {
    icon: Gift,
    title: "Earn",
    description: "Earn rewards on their transactions.",
  },
];

const mockReferrals = [
  {
    id: 1,
    user: "0x1234...5678",
    invested: "$1,250.00",
    earned: "$12.50",
    date: "2026-01-10",
  },
  {
    id: 2,
    user: "0x8765...4321",
    invested: "$3,500.00",
    earned: "$35.00",
    date: "2026-01-08",
  },
];

const UserRefer = () => {
  const [isSignedIn] = useState(true);
  const referralCode = "EP-USER-2026";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    toast({ title: "Copied", description: "Referral code copied." });
  };

  const handleShare = () => {
    toast({ title: "Share", description: "Sharing options coming soon." });
  };

  const handleSignIn = () => {
    toast({ title: "Dev Mode", description: "Sign in is for dev only." });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8">
      {/* ================= HERO ================= */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-8">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-3xl lg:text-4xl font-bold text-white">
              Refer Friends.
            </h1>
            <h2 className="text-3xl lg:text-4xl font-bold text-purple-400 mb-4">
              Earn EP Stars.
            </h2>
            <p className="text-white/60 max-w-xl">
              Invite friends to Estate Protocol and earn commissions on every
              purchase they make.
            </p>
          </div>

          <div className="w-40 h-40 lg:w-48 lg:h-48 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
            <img
              src="/img/step-house-2.svg"
              alt="Refer & Earn"
              className="w-36 h-36 object-contain"
            />
          </div>
        </div>
      </div>

      {/* ================= HOW IT WORKS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {referralSteps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] to-[#0b0816] p-6 text-center"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-white/50">{step.description}</p>
            </div>
          );
        })}
      </div>

      {/* ================= REFERRAL CODE ================= */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-8">
        <h2 className="text-2xl font-bold text-white mb-2">
          Share your referral code
        </h2>
        <p className="text-white/50 mb-6">
          Copy or share your referral code with friends.
        </p>

        {isSignedIn ? (
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              value={referralCode}
              readOnly
              className="h-12 rounded-xl bg-white/5 border-white/10 text-white font-mono"
            />
            <Button
              variant="outline"
              onClick={handleCopy}
              className="h-12 rounded-xl border-white/10"
            >
              <Copy className="w-4 h-4" />
            </Button>
            <Button
              onClick={handleShare}
              className="h-12 rounded-xl bg-gradient-to-r from-[#c084fc] to-[#a855f7] text-black font-semibold"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Input value="Sign in to refer" readOnly />
            <Button onClick={handleSignIn}>Sign in</Button>
          </div>
        )}
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden lg:block rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-8">
        <h2 className="text-2xl font-bold text-white mb-8">My Referrals</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              {["User", "Invested", "Earned", "Date"].map((h) => (
                <th
                  key={h}
                  className="text-left py-4 px-4 text-sm font-medium text-white/50"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockReferrals.map((r) => (
              <tr
                key={r.id}
                className="border-b border-white/5 hover:bg-white/5 transition"
              >
                <td className="py-4 px-4 font-mono text-white">{r.user}</td>
                <td className="py-4 px-4 text-white">{r.invested}</td>
                <td className="py-4 px-4 text-purple-400">{r.earned}</td>
                <td className="py-4 px-4 text-white/40">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="lg:hidden space-y-4">
        <h2 className="text-2xl font-bold text-white">My Referrals</h2>

        {mockReferrals.map((r) => (
          <div
            key={r.id}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] to-[#0b0816] p-6 space-y-3"
          >
            <p className="font-mono text-white">{r.user}</p>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-white/50">Invested</p>
                <p className="text-white">{r.invested}</p>
              </div>
              <div>
                <p className="text-white/50">Earned</p>
                <p className="text-purple-400">{r.earned}</p>
              </div>
            </div>

            <p className="text-xs text-white/40">{r.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserRefer;
