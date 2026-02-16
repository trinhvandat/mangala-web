export function DashboardScreen({ onLogout }) {
  return (
    <div className="fixed inset-0 overflow-hidden bg-white step-content">
      <div className="dashboard-layout">
        <aside className="flex flex-col border-r border-slate-200 bg-slate-50 p-6">
          <div className="mb-10 flex items-center gap-2 px-2">
            <div className="h-8 w-8 rounded-lg bg-blue-600" />
            <span className="font-bold tracking-tight text-slate-900">NexusApp</span>
          </div>
          <nav className="flex-1 space-y-1">
            <a href="#" className="flex items-center gap-3 rounded-xl bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600">
              Overview
            </a>
            <a href="#" className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-500 transition-all hover:bg-slate-100">
              Projects
            </a>
            <a href="#" className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-500 transition-all hover:bg-slate-100">
              Team
            </a>
          </nav>
          <div className="border-t border-slate-200 pt-6">
            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-400 transition-all hover:bg-red-50 hover:text-red-500"
            >
              Logout
            </button>
          </div>
        </aside>

        <main className="w-full overflow-y-auto bg-white p-10">
          <header className="mb-10 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Welcome back, Alex!</h1>
              <p className="text-sm text-slate-500">You are logged in securely with your passkey.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-emerald-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider">Passkey Protected</span>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-sm font-bold text-slate-400">
                A
              </div>
            </div>
          </header>

          <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="mb-2 text-xs font-bold uppercase text-slate-400">Active Projects</p>
              <p className="text-3xl font-bold">12</p>
              <p className="mt-2 text-xs font-medium text-emerald-500">↑ 2 from last month</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="mb-2 text-xs font-bold uppercase text-slate-400">Security Score</p>
              <p className="text-3xl font-bold">98/100</p>
              <p className="mt-2 text-xs font-medium text-blue-500">Optimal setting</p>
            </div>
            <div className="relative overflow-hidden rounded-[24px] bg-blue-600 p-6 text-white shadow-lg shadow-blue-200">
              <div className="relative z-10">
                <p className="mb-2 text-xs font-bold uppercase text-blue-100">Auth Method</p>
                <p className="text-2xl font-bold italic">Biometric Passkey</p>
                <p className="mt-2 text-xs font-medium text-blue-100">FIDO2 Protocol</p>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-100 bg-slate-50 p-8">
            <h3 className="mb-6 font-bold text-slate-800">Recent Security Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                <div>
                  <p className="text-sm font-bold text-slate-800">Passkey Authentication</p>
                  <p className="text-xs text-slate-400">Successfully signed in using FaceID</p>
                </div>
                <span className="text-xs font-medium text-slate-400">Just now</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
