import { DashboardScreen } from "../components/DashboardScreen";
import { RegisterCard } from "../components/RegisterCard";
import { SystemDialog } from "../components/SystemDialog";
import { useRegisterFlow } from "../hooks/useRegisterFlow";
import "./register-page.css";

export default function RegisterPage() {
  const flow = useRegisterFlow();

  if (flow.step === flow.STEP.DASHBOARD) {
    return <DashboardScreen onLogout={flow.onLogout} />;
  }

  return (
    <main className="bg-pattern flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-[450px]">
        <RegisterCard flow={flow} />
      </div>

      {flow.error && (
        <div className="fixed bottom-6 left-1/2 w-[92%] max-w-xl -translate-x-1/2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-lg">
          {flow.error}
        </div>
      )}

      <SystemDialog
        open={flow.dialogOpen}
        mode={flow.dialogMode}
        email={flow.dialogMode === flow.DIALOG_MODE.SIGN_IN ? flow.signInEmail : flow.email}
        loading={flow.loading}
        onCancel={flow.onCloseDialog}
        onContinue={flow.onConfirmDialog}
      />
    </main>
  );
}
