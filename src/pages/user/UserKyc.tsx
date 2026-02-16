import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "India",
  "Singapore",
  "Japan",
  "South Korea",
];

const UserKYC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    referralCode: "",
    country: "India",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "KYC Submitted",
      description: "Your KYC details have been saved successfully.",
    });
  };
console.log(":");

  

  return (
    <div className="max-w-5xl mx-auto px-4">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-8 ">
        <h1 className="text-2xl font-bold text-white mb-10">
          Profile Details
        </h1>

        <form onSubmit={handleSubmit} className="space-y-7">
          {/* First Name */}
          <div className="space-y-2">
            <Label className="text-white/70">First Name</Label>
            <Input
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              placeholder="Enter your first name"
              className="h-12 bg-white/5 border-white/10 text-white placeholder:text-white/40 rounded-xl"
            />
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <Label className="text-white/70">Last Name</Label>
            <Input
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
              placeholder="Enter your last name"
              className="h-12 bg-white/5 border-white/10 text-white placeholder:text-white/40 rounded-xl"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label className="text-white/70">Email</Label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Enter your email"
              className="h-12 bg-white/5 border-white/10 text-white placeholder:text-white/40 rounded-xl"
            />
          </div>

          {/* Referral */}
          <div className="space-y-2">
            <Label className="text-white/70">
              Referral Code (Optional)
            </Label>
            <Input
              value={formData.referralCode}
              onChange={(e) =>
                setFormData({ ...formData, referralCode: e.target.value })
              }
              placeholder="Enter referral code"
              className="h-12 bg-white/5 border-white/10 text-white placeholder:text-white/40 rounded-xl"
            />
          </div>

          {/* Country */}
          <div className="space-y-2">
            <Label className="text-white/70">
              Residency Country
            </Label>
            <Select
              value={formData.country}
              onValueChange={(value) =>
                setFormData({ ...formData, country: value })
              }
            >
              <SelectTrigger className="h-12 rounded-xl bg-white/5 border-white/10 text-white">
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent className="bg-[#1c1633] border-white/10 text-white rounded-xl">
                {countries.map((country) => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="btn-wallet inline-flex items-center gap-2"
          >
            Save Details
          </Button>
        </form>
      </div>
    </div>
  );
};

export default UserKYC;
