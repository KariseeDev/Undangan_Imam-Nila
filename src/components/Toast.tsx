import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import type { ToastItem, ToastType } from "@/types";

const ToastContext = createContext<{ push: (type: ToastType, message: string) => void }>({
  push: () => undefined,
});

export function useToast() {
  return useContext(ToastContext);
}

const STYLES: Record<ToastType, { border: string; iconColor: string }> = {
  success: { border: "border-gold/70", iconColor: "text-gold-light" },
  error: { border: "border-rose-dust/70", iconColor: "text-rose-dust" },
  info: { border: "border-gold/50", iconColor: "text-gold" },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const push = useCallback((type: ToastType, message: string) => {
    const id = ++idRef.current;
    setToasts((prev) => [...prev, { id, type, message }].slice(-4));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismiss = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed left-1/2 top-4 z-[120] flex w-[min(92vw,26rem)] -translate-x-1/2 flex-col gap-2"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`toast-enter pointer-events-auto flex items-start gap-3 rounded-xl border ${STYLES[t.type].border} bg-brown-deep/95 px-4 py-3 text-cream shadow-[0_18px_40px_-16px_rgba(36,28,23,.8)] backdrop-blur`}
          >
            <span className={`mt-0.5 shrink-0 ${STYLES[t.type].iconColor}`}>
              {t.type === "success" && <CheckCircle2 className="h-5 w-5" />}
              {t.type === "error" && <AlertTriangle className="h-5 w-5" />}
              {t.type === "info" && <Info className="h-5 w-5" />}
            </span>
            <p className="flex-1 text-sm leading-snug">{t.message}</p>
            <button
              onClick={() => dismiss(t.id)}
              className="shrink-0 rounded p-0.5 text-cream/50 transition-colors hover:text-cream"
              aria-label="Tutup notifikasi"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
