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

/* -------- BASE URL FROM ENV -------- */
const API_BASE_URL =
  (typeof import.meta !== "undefined" &&
    (import.meta as any).env?.VITE_API_BASE_URL) ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "";

/* -------- GET AUTH TOKEN -------- */
const getAuthToken = () => {
  return (
    localStorage.getItem("token") ||
    localStorage.getItem("access_token") ||
    ""
  );
};

const UserKYC = () => {
  const [kycMethod, setKycMethod] = useState<"provider" | "manual">("provider");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    documentType: "",
    documentFile: null as File | null,
  });

  /* -------- AUTO VERIFICATION -------- */
  const startAutoVerification = async () => {
    const token = getAuthToken();

    if (!token) {
      toast({
        title: "Unauthorized",
        description: "Please login again.",
      });
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE_URL}/api/kyc/createKyc`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          kyc_type: "provider",
          doc_type: "auto",
        }),
      });

      if (!res.ok) throw new Error();

      const data = await res.json();

      toast({
        title: "Verification Started",
        description: data.message || "Automatic verification started.",
      });

      // Optional redirect if backend returns URL
      // if (data.verification_url) {
      //   window.location.href = data.verification_url;
      // }

    } catch {
      toast({
        title: "Error",
        description: "Failed to start automatic verification.",
      });
    } finally {
      setLoading(false);
    }
  };

  /* -------- MANUAL SUBMIT -------- */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = getAuthToken();

    if (!token) {
      toast({
        title: "Unauthorized",
        description: "Please login again.",
      });
      return;
    }

    if (!formData.documentType || !formData.documentFile) {
      toast({
        title: "Missing Document",
        description: "Please select document type and upload file.",
      });
      return;
    }

    try {
      setLoading(true);

      const formPayload = new FormData();
      formPayload.append("kyc_type", "manual");
      formPayload.append("doc_type", formData.documentType);
      formPayload.append("file", formData.documentFile);

      const res = await fetch(`${API_BASE_URL}/api/kyc/createKyc`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formPayload,
      });

      if (!res.ok) throw new Error();

      const data = await res.json();

      toast({
        title: "KYC Submitted",
        description: data.message || "Document uploaded successfully.",
      });

      setFormData({ documentType: "", documentFile: null });

    } catch {
      toast({
        title: "Upload Failed",
        description: "Could not submit manual KYC.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1338] via-[#120d24] to-[#0b0816] p-8">
        <h1 className="text-2xl font-bold text-white mb-10">
          KYC Verification
        </h1>

        {/* METHOD SELECTOR */}
        <div className="space-y-3 mb-8">
          <Label className="text-white/70">Choose Verification Method</Label>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setKycMethod("provider")}
              className={`h-12 rounded-xl border ${
                kycMethod === "provider"
                  ? "bg-white text-black"
                  : "bg-white/5 text-white border-white/10"
              }`}
            >
              KYC Automatically
            </button>

            <button
              type="button"
              onClick={() => setKycMethod("manual")}
              className={`h-12 rounded-xl border ${
                kycMethod === "manual"
                  ? "bg-white text-black"
                  : "bg-white/5 text-white border-white/10"
              }`}
            >
              KYC Manually
            </button>
          </div>
        </div>

        {/* AUTO KYC */}
        {kycMethod === "provider" && (
          <div className="flex justify-center pt-6">
            <Button
              onClick={startAutoVerification}
              className="btn-wallet px-10 h-12"
              disabled={loading}
            >
              {loading ? "Starting..." : "Start Automatic Verification"}
            </Button>
          </div>
        )}

        {/* MANUAL KYC */}
        {kycMethod === "manual" && (
          <form onSubmit={handleSubmit} className="space-y-7">

            <div className="space-y-2">
              <Label className="text-white/70">Document Type</Label>
              <Select
                value={formData.documentType}
                onValueChange={(value) =>
                  setFormData({ ...formData, documentType: value })
                }
              >
                <SelectTrigger className="h-12 rounded-xl bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Select document" />
                </SelectTrigger>

                <SelectContent className="bg-[#1c1633] border-white/10 text-white rounded-xl">
                  <SelectItem value="aadhaar">Aadhaar Card</SelectItem>
                  <SelectItem value="pan">PAN Card</SelectItem>
                  <SelectItem value="passport">Passport</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-white/70">Upload File</Label>
              <Input
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    documentFile: e.target.files?.[0] || null,
                  })
                }
                className="h-12 bg-white/5 border-white/10 text-white rounded-xl"
              />
            </div>

            <Button type="submit" className="btn-wallet" disabled={loading}>
              {loading ? "Submitting..." : "Submit Manual KYC"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default UserKYC;