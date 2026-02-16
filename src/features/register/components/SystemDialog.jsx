export function SystemDialog({ open, loading, mode, email, onCancel, onContinue }) {
  if (!open) {
    return null;
  }

  const isSignIn = mode === "sign_in";
  const title = isSignIn ? "Sign In" : "Create Passkey";
  const description = isSignIn
    ? `Verify your identity to sign in to ${email || "your account"}.`
    : "Create a passkey for your account to sign in securely next time.";
  const actionLabel = isSignIn ? "Verify" : "Continue";

  return (
    <div className="system-dialog-overlay fixed inset-0 z-50 flex items-center justify-center">
      <div className="w-full max-w-[340px] rounded-[24px] border border-white/40 bg-white/95 p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 shadow-inner">
            <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3c1.268 0 2.39.246 3.44.692m1.473 3.425a10.007 10.007 0 011.528 3.883m-3.176-7.658a7.95 7.95 0 012.783 2.556m-2.783-2.556a7.96 7.96 0 012.226 5.075m-2.226-5.075L15 5.5m-3 12.5a3 3 0 100-6 3 3 0 000 6z"
              />
            </svg>
          </div>
          <div className="flex-1 text-left">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Security</p>
            <p className="text-sm font-bold text-slate-800">{title}</p>
          </div>
        </div>
        <p className="mb-8 text-left text-xs leading-relaxed text-slate-500">{description}</p>
        <div className="flex gap-3 border-t border-slate-100 pt-5">
          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 py-2 text-sm font-semibold text-slate-400 transition-colors hover:text-slate-600 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={onContinue}
            disabled={loading}
            className="flex-1 rounded-xl bg-blue-600 py-2 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Processing..." : actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
