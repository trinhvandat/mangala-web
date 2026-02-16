function StepOne({ email, loading, onEmailChange, onContinue, onGoToSignIn }) {
  return (
    <div className="step-content">
      <div className="mb-8">
        <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">Create your account</h2>
        <p className="text-sm text-slate-500">Start your passwordless journey today.</p>
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <label className="ml-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Work Email
          </label>
          <input
            type="email"
            placeholder="name@company.com"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-700 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
          />
        </div>

        <button
          onClick={onContinue}
          disabled={loading}
          className="btn-primary w-full rounded-2xl py-4 font-semibold text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Processing..." : "Continue"}
        </button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-100" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-3 text-slate-400">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 py-3 transition-all hover:bg-slate-50">
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="text-sm font-semibold">Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 py-3 transition-all hover:bg-slate-50">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.05 20.28c-.98.95-2.05.88-3.08.35-1.09-.58-2.01-.58-3.14 0-1.28.69-2.11.52-3.04-.39-4.04-4.14-3.41-10.37 1.25-10.61 1.21.06 2.05.74 2.76.78.85.05 2.03-.84 3.46-.73 1.63.14 2.84.77 3.59 1.83-3.23 1.93-2.71 5.96.48 7.25-.66 1.66-1.55 3.3-2.28 3.52zM12.03 7.25c-.08-2.13 1.76-4.04 3.84-4.25.22 2.45-2.12 4.41-3.84 4.25z" />
            </svg>
            <span className="text-sm font-semibold text-slate-900">Apple</span>
          </button>
        </div>
      </div>

      <div className="mt-10 text-center">
        <p className="text-xs text-slate-400">
          Already have an account?{" "}
          <button onClick={onGoToSignIn} className="font-bold text-blue-600 hover:underline">
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}

function StepSignIn({ signInEmail, onSignInEmailChange, onOpenSignInDialog, onGoToRegister }) {
  return (
    <div className="step-content">
      <div className="mb-8">
        <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">Welcome back</h2>
        <p className="text-sm text-slate-500">Sign in to your account with your passkey.</p>
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <label className="ml-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">Email address</label>
          <input
            type="email"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-700 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={signInEmail}
            onChange={(event) => onSignInEmailChange(event.target.value)}
          />
        </div>

        <button
          onClick={onOpenSignInDialog}
          className="btn-primary flex w-full items-center justify-center gap-3 rounded-2xl py-4 font-semibold text-white shadow-xl shadow-blue-500/20 transition-all hover:brightness-110"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
            />
          </svg>
          Sign in with Passkey
        </button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-100" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-3 text-slate-400">Or use other methods</span>
          </div>
        </div>

        <button className="w-full rounded-2xl border border-slate-200 py-3.5 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50">
          Sign in with Password
        </button>
      </div>

      <div className="mt-10 text-center">
        <p className="text-xs text-slate-400">
          Don&apos;t have an account?{" "}
          <button onClick={onGoToRegister} className="font-bold text-blue-600 hover:underline">
            Create one
          </button>
        </p>
      </div>
    </div>
  );
}

function StepTwo({ loading, onBack, onCreatePasskey, onUsePassword }) {
  return (
    <div className="step-content">
      <button onClick={onBack} className="mb-6 flex items-center gap-2 text-slate-400 transition-colors hover:text-slate-600">
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
        <span className="text-xs font-bold uppercase tracking-wider">Back</span>
      </button>

      <div className="mb-8 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-600 shadow-inner">
          <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
            />
          </svg>
        </div>
        <h2 className="mb-2 text-2xl font-bold text-slate-900">Register with a Passkey</h2>
        <p className="text-sm text-slate-500">Experience secure, fast, and passwordless sign-ins.</p>
      </div>

      <div className="mb-10 space-y-4">
        <div className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
          <div className="mt-0.5 text-blue-600">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <p className="text-sm text-slate-600">Use your fingerprint or face to authenticate yourself.</p>
        </div>
        <div className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
          <div className="mt-0.5 text-blue-600">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <p className="text-sm text-slate-600">Protect your account against phishing and data breaches.</p>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={onCreatePasskey}
          disabled={loading}
          className="btn-primary w-full rounded-2xl py-4 font-semibold text-white shadow-xl shadow-blue-500/20 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Processing..." : "Create Passkey now"}
        </button>
        <button onClick={onUsePassword} className="w-full py-2 text-sm font-medium text-slate-400 transition-colors hover:text-slate-600">
          I&apos;d rather use a password
        </button>
      </div>
    </div>
  );
}

function StepThree({ completePayload, onGoDashboard }) {
  const deviceName = completePayload?.deviceName || "Current Device";
  return (
    <div className="step-content text-center">
      <div className="mb-10">
        <div className="mx-auto mb-6 flex h-24 w-24 rotate-3 items-center justify-center rounded-[32px] bg-emerald-100 text-emerald-600 shadow-lg shadow-emerald-500/10">
          <svg className="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mb-3 text-3xl font-bold text-slate-900">You&apos;re all set!</h2>
        <p className="px-4 text-sm text-slate-500">Passkey successfully linked to your account</p>
      </div>

      <div className="mb-8 rounded-2xl border border-blue-100 bg-blue-50/50 p-6 text-left">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-blue-400">Device Information</p>
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-white p-2 shadow-sm">
            <svg className="h-5 w-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-700">{deviceName}</p>
            <p className="text-xs text-slate-400">Synced via Cloud Keychain</p>
          </div>
        </div>
      </div>

      <button
        onClick={onGoDashboard}
        className="w-full rounded-2xl bg-slate-900 py-4 font-semibold text-white shadow-xl shadow-slate-900/20 transition-all hover:bg-slate-800"
      >
        Go to Dashboard
      </button>
      <p className="mt-6 text-[11px] italic text-slate-400">Next time, just one tap to sign in.</p>
    </div>
  );
}

export function RegisterCard({ flow }) {
  const {
    step,
    STEP,
    progress,
    email,
    setEmail,
    signInEmail,
    setSignInEmail,
    loading,
    completePayload,
    onContinueInput,
    onBackToInput,
    onOpenDialog,
    onOpenSignInDialog,
    onGoToSignIn,
    onGoToRegister,
    onGoToDashboard,
    setStep,
  } = flow;

  const showProgress = step !== STEP.SIGN_IN;

  return (
    <div className="auth-card relative w-full max-w-[450px] overflow-hidden rounded-[32px] border border-slate-100 bg-white shadow-2xl shadow-blue-900/10">
      {showProgress && (
        <div className="absolute left-0 top-0 h-1 w-full bg-slate-50">
          <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      )}
      <div className="p-10">
        {step === STEP.INPUT && (
          <StepOne
            email={email}
            loading={loading}
            onEmailChange={setEmail}
            onContinue={onContinueInput}
            onGoToSignIn={onGoToSignIn}
          />
        )}
        {step === STEP.SIGN_IN && (
          <StepSignIn
            signInEmail={signInEmail}
            onSignInEmailChange={setSignInEmail}
            onOpenSignInDialog={onOpenSignInDialog}
            onGoToRegister={onGoToRegister}
          />
        )}
        {step === STEP.EDUCATION && (
          <StepTwo
            loading={loading}
            onBack={onBackToInput}
            onCreatePasskey={onOpenDialog}
            onUsePassword={() => setStep(STEP.SUCCESS)}
          />
        )}
        {step === STEP.SUCCESS && <StepThree completePayload={completePayload} onGoDashboard={onGoToDashboard} />}
      </div>
    </div>
  );
}
