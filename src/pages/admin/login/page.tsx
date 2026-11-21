import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Lock } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useSeo } from "@/lib/seo";

export default function AdminLogin() {
  const { signIn, session, loading } = useAuth();
  const navigate = useNavigate();
  useSeo({ title: "Yönetim Girişi", description: "Yönetim paneli girişi.", path: "/admin", noindex: true });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && session) navigate("/admin/dashboard", { replace: true });
  }, [loading, session, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setError(null);
    const { error } = await signIn(email, password);
    setBusy(false);
    if (error) setError("Giriş başarısız: " + error);
    else navigate("/admin/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A1F44] p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-[#E63329] flex items-center justify-center mx-auto mb-3">
            <span className="text-white font-black">D</span>
          </div>
          <h1 className="text-white font-bold text-lg">DISPLAY Admin Panel</h1>
          <p className="text-white/40 text-xs mt-1">Yönetim paneline giriş yapın</p>
        </div>
        <form onSubmit={submit} className="bg-white rounded-2xl p-6 shadow-xl">
          <label className="block mb-4">
            <span className="block text-xs font-semibold text-gray-600 mb-1.5">E-posta</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#E63329]" />
          </label>
          <label className="block mb-5">
            <span className="block text-xs font-semibold text-gray-600 mb-1.5">Şifre</span>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#E63329]" />
          </label>
          {error && <p className="text-xs text-red-600 mb-4">{error}</p>}
          <button type="submit" disabled={busy}
            className="w-full flex items-center justify-center gap-2 bg-[#E63329] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#c72a20] transition-colors disabled:opacity-50 cursor-pointer">
            {busy ? <Loader2 size={16} className="animate-spin" /> : <Lock size={15} />} Giriş Yap
          </button>
        </form>
        <p className="text-center text-white/30 text-[11px] mt-4">Supabase Auth ile korunmaktadır</p>
      </div>
    </div>
  );
}
