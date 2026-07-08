import { createContext, useContext, useState, useCallback } from "react";
import { X, UploadCloud, Plus, Trash2, Loader2 } from "lucide-react";
import { uploadMedia } from "@/lib/admin";

// ---------------- Toast ----------------
interface Toast { id: number; msg: string; type: "success" | "error" }
const ToastCtx = createContext<(msg: string, type?: "success" | "error") => void>(() => {});
// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((msg: string, type: "success" | "error" = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] space-y-2">
        {toasts.map((t) => (
          <div key={t.id}
            className={`px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white ${t.type === "success" ? "bg-emerald-600" : "bg-red-600"}`}>
            {t.msg}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

// ---------------- Buttons ----------------
export function Btn({ children, variant = "primary", loading, ...props }: any) {
  const styles: Record<string, string> = {
    primary: "bg-[#E63329] text-white hover:bg-[#c72a20]",
    dark: "bg-[#0A1F44] text-white hover:bg-[#0a1a38]",
    ghost: "bg-gray-100 text-gray-700 hover:bg-gray-200",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
  };
  return (
    <button {...props} disabled={loading || props.disabled}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer ${styles[variant]} ${props.className ?? ""}`}>
      {loading && <Loader2 size={15} className="animate-spin" />}
      {children}
    </button>
  );
}

// ---------------- Modal ----------------
export function Modal({ open, onClose, title, children, wide }: any) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 py-10">
      <div className={`w-full ${wide ? "max-w-3xl" : "max-w-lg"} bg-white rounded-2xl shadow-2xl`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-bold text-gray-900">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// ---------------- Form controls ----------------
export function Field({ label, children, hint }: any) {
  return (
    <label className="block mb-4">
      <span className="block text-xs font-semibold text-gray-600 mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-gray-400 mt-1">{hint}</span>}
    </label>
  );
}

export const inputCls =
  "w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#E63329] transition-colors";

export function Toggle({ checked, onChange, label }: any) {
  return (
    <button type="button" onClick={() => onChange(!checked)}
      className="flex items-center gap-2.5 cursor-pointer">
      <span className={`w-10 h-6 rounded-full p-0.5 transition-colors ${checked ? "bg-[#E63329]" : "bg-gray-300"}`}>
        <span className={`block w-5 h-5 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-4" : ""}`} />
      </span>
      <span className="text-sm text-gray-700">{label}</span>
    </button>
  );
}

// ---------------- String[] list editor ----------------
export function ListEditor({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const [draft, setDraft] = useState("");
  const add = () => { if (draft.trim()) { onChange([...value, draft.trim()]); setDraft(""); } };
  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input value={draft} onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }}
          placeholder={placeholder} className={inputCls} />
        <button type="button" onClick={add} className="px-3 rounded-xl bg-gray-100 hover:bg-gray-200 cursor-pointer"><Plus size={16} /></button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {value.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 rounded-lg text-xs text-gray-700">
            {item}
            <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="text-gray-400 hover:text-red-500 cursor-pointer"><X size={12} /></button>
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------------- Image uploader (single) ----------------
export function ImageInput({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try { onChange(await uploadMedia(file)); toast("Görsel yüklendi"); }
    catch (err: any) { toast("Yükleme hatası: " + err.message, "error"); }
    finally { setBusy(false); }
  };
  return (
    <div className="flex items-center gap-3">
      <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0 flex items-center justify-center">
        {value ? <img src={value} alt="" className="w-full h-full object-cover" /> : <UploadCloud size={18} className="text-gray-300" />}
      </div>
      <div className="flex-1">
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Görsel URL veya yükle" className={inputCls} />
        <label className="inline-flex items-center gap-1.5 mt-1.5 text-xs text-[#E63329] font-semibold cursor-pointer">
          {busy ? <Loader2 size={12} className="animate-spin" /> : <UploadCloud size={12} />} Dosya yükle
          <input type="file" accept="image/*" onChange={onFile} className="hidden" />
        </label>
      </div>
    </div>
  );
}

// ---------------- Multi image ----------------
export function MultiImageInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="space-y-2">
      {value.map((url, i) => (
        <div key={i} className="flex items-center gap-2">
          <img src={url} alt="" className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
          <input value={url} onChange={(e) => onChange(value.map((u, j) => (j === i ? e.target.value : u)))} className={inputCls} />
          <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="text-gray-400 hover:text-red-500 cursor-pointer"><Trash2 size={16} /></button>
        </div>
      ))}
      <ImageInput value="" onChange={(url) => url && onChange([...value, url])} />
    </div>
  );
}

// ---------------- Misc ----------------
export function Spinner() {
  return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-[#E63329]" size={28} /></div>;
}

export function ConfirmDelete({ onConfirm, label = "Bu kaydı silmek istediğinize emin misiniz?" }: any) {
  return () => { if (window.confirm(label)) onConfirm(); };
}
