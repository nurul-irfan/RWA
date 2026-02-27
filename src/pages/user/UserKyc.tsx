import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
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
import { Loader2, CheckCircle2, Clock } from "lucide-react"; // Assuming lucide-react is installed

/* ================= ENV ================= */
const API_BASE_URL =
  (import.meta as any).env?.VITE_API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "";

/* ================= TOKEN ================= */
const getAuthToken = () =>
  localStorage.getItem("token") || localStorage.getItem("access_token") || "";

/* ================= AUTH HANDLER ================= */
const handleAuthError = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("access_token");
  toast({ title: "Session Expired", description: "Please login again" });
  window.location.href = "/login";
};

/* ================= AUTH FETCH ================= */
const authFetch = async (url: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const res = await fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
    },
  });
  if (res.status === 401) {
    handleAuthError();
    throw new Error("Unauthorized");
  }
  return res;
};

type KycStatus = "idle" | "pending" | "approved" | "rejected";

const UserKYC = () => {
  const { address, isConnected } = useAccount();

  const [kycMethod, setKycMethod] = useState<"provider" | "manual">("provider");
  const [kycStatus, setKycStatus] = useState<KycStatus>("idle");
  const [loading, setLoading] = useState(true); // Start true to show initial fetch
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "",
    documentType: "",
    documentFiles: [] as File[],
  });

  /* ================= FETCH USER & KYC DATA ================= */
  useEffect(() => {
    if (!isConnected) {
      setLoading(false);
      return;
    }
    fetchUserDetails();
  }, [isConnected]);

  const fetchUserDetails = async () => {
    try {
      setLoading(true);
      const res = await authFetch(`${API_BASE_URL}/api/users/getKYCByUserId`);
      const result = await res.json();

      if (result.success && result.data) {
        const user = result.data;

        // Pre-fill data only if values are not "any" or empty
        setFormData((prev) => ({
          ...prev,
          firstName: user.firstName !== "any" ? user.firstName : prev.firstName,
          lastName: user.lastName !== "any" ? user.lastName : prev.lastName,
          email: user.email !== "abcd" ? user.email : prev.email,
          country: user.country !== "any" ? user.country : prev.country,
        }));

        if (user.user_kyc && user.user_kyc.length > 0) {
          setKycStatus(user.user_kyc[0].status);
        }
      }
    } catch (err) {
      console.error("Error fetching user details", err);
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    if (!formData.firstName || !formData.lastName || !formData.email) {
      toast({
        title: "Validation Error",
        description: "Fill all required fields",
      });
      return false;
    }
    return true;
  };

  /* ================= ACTIONS ================= */
  const startAutoVerification = async () => {
    if (!validate()) return;
    try {
      setSubmitting(true);
      const res = await authFetch(`${API_BASE_URL}/api/kyc/createKyc`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kyc_type: "provider",
          wallet: address,
          doc_type: "auto",
          ...formData,
        }),
      });
      const data = await res.json();
      setKycStatus("pending");
      toast({ title: "Success", description: data.message });
    } catch (err: any) {
      toast({ title: "Error", description: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (!formData.documentType || formData.documentFiles.length === 0) {
      toast({
        title: "Missing Document",
        description: "Upload a document file",
      });
      return;
    }

    try {
      setSubmitting(true);
      const payload = new FormData();
      payload.append("kyc_type", "manual");
      payload.append("wallet", address || "");
      payload.append("doc_type", formData.documentType);
      formData.documentFiles.forEach((file) => {
        payload.append("files", file);
      });
      payload.append("firstName", formData.firstName);
      payload.append("lastName", formData.lastName);
      payload.append("email", formData.email);
      payload.append("country", formData.country);

      const res = await authFetch(`${API_BASE_URL}/api/kyc/createKyc`, {
        method: "POST",
        body: payload,
      });
      const data = await res.json();
      setKycStatus("pending");
      toast({ title: "KYC Submitted", description: data.message });

      setKycStatus("approved");
      toast({ title: "KYC Approved", description: data.message });

      setKycStatus("rejected");
      toast({ title: "KYC Rejected", description: data.message });
    } catch (err: any) {
      toast({ title: "Upload Failed", description: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  /* ================= ATTRACTIVE LOADER ================= */
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-t-2 border-b-2 border-purple-500 animate-spin"></div>
          <div className="absolute top-0 left-0 h-16 w-16 rounded-full border-l-2 border-r-2 border-purple-200/20 animate-pulse"></div>
        </div>
        <p className="text-purple-400 font-medium animate-pulse">
          Fetching account details...
        </p>
      </div>
    );
  }

  /* ================= STATUS SCREENS ================= */
  if (kycStatus === "pending") {
    return (
      <div className="max-w-xl mx-auto px-4 py-10">
        <div className="rounded-3xl border border-yellow-500/20 bg-yellow-500/5 p-10 text-center backdrop-blur-sm">
          <Clock className="h-16 w-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
          <h1 className="text-2xl font-bold text-yellow-500">
            Verification Pending
          </h1>
          <p className="text-white/60 mt-3">
            We are reviewing your documents. This usually takes 24-48 hours.
          </p>
        </div>
      </div>
    );
  }

  if (kycStatus === "approved") {
    return (
      <div className="max-w-xl mx-auto px-4 py-10">
        <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-10 text-center backdrop-blur-sm">
          <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-green-500">
            Identity Verified
          </h1>
          <p className="text-white/60 mt-3">
            Your KYC has been successfully completed.
          </p>
        </div>
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="text-white/70 text-center py-20 border border-dashed border-white/10 rounded-3xl">
        Please connect your wallet to proceed with KYC.
      </div>
    );
  }

  /* ================= MAIN FORM UI ================= */
  return (
    <div className="max-w-3xl mx-auto px-4 mb-20">
      <div className="rounded-3xl border border-white/10 bg-[#0b0816] p-8 shadow-2xl">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">KYC Verification</h1>
          <p className="text-white/40 mt-1">
            Please provide your legal information
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-2">
            <Label className="text-white/60 ml-1">First Name</Label>
            <Input
              className="bg-white/5 border-white/10 text-white h-12 rounded-xl focus:ring-purple-500"
              placeholder="Enter first name"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/60 ml-1">Last Name</Label>
            <Input
              className="bg-white/5 border-white/10 text-white h-12 rounded-xl"
              placeholder="Enter last name"
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <Label className="text-white/60 ml-1">Country</Label>
            <Input
              className="bg-white/5 border-white/10 text-white h-12 rounded-xl"
              placeholder="Enter country"
              value={formData.country}
              onChange={(e) =>
                setFormData({ ...formData, country: e.target.value })
              }
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label className="text-white/60 ml-1">Email Address</Label>
            <Input
              type="email"
              className="bg-white/5 border-white/10 text-white h-12 rounded-xl"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
        </div>

        <div className="flex p-1 bg-white/5 rounded-2xl mb-8">
          <button
            onClick={() => setKycMethod("provider")}
            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
              kycMethod === "provider"
                ? "bg-purple-600 text-white shadow-lg"
                : "text-white/40 hover:text-white"
            }`}
          >
            Automatic (Instant)
          </button>
          <button
            onClick={() => setKycMethod("manual")}
            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
              kycMethod === "manual"
                ? "bg-purple-600 text-white shadow-lg"
                : "text-white/40 hover:text-white"
            }`}
          >
            Manual Upload
          </button>
        </div>

        {kycMethod === "provider" ? (
          <Button
            className="w-full h-14 rounded-2xl bg-purple-600 hover:bg-purple-500 text-lg font-semibold"
            onClick={startAutoVerification}
            disabled={submitting}
          >
            {submitting ? <Loader2 className="animate-spin mr-2" /> : null}
            {submitting ? "Processing..." : "Continue to Instant KYC"}
          </Button>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-white/60 ml-1">Document Type</Label>
              <Select
                value={formData.documentType}
                onValueChange={(val) =>
                  setFormData({ ...formData, documentType: val })
                }
              >
                <SelectTrigger className="bg-white/5 border-white/10 text-white h-12 rounded-xl">
                  <SelectValue placeholder="Select document type" />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1625] border-white/10 text-white">
                  <SelectItem value="aadhaar">Aadhaar Card</SelectItem>
                  <SelectItem value="pan">PAN Card</SelectItem>
                  <SelectItem value="passport">Passport</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-white/60 ml-1">
                Upload File (PDF, JPG, PNG)
              </Label>
              <div className="border-2 border-dashed border-white/10 rounded-2xl p-4 hover:border-purple-500/50 transition-colors">
                <Input
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.pdf"
                  className="bg-transparent border-none text-white cursor-pointer"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      documentFiles: e.target.files
                        ? Array.from(e.target.files)
                        : [],
                    })
                  }
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-14 rounded-2xl bg-purple-600 hover:bg-purple-500 text-lg font-semibold"
              disabled={submitting}
            >
              {submitting ? (
                <Loader2 className="animate-spin mr-2" />
              ) : (
                "Submit Documents"
              )}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default UserKYC;
