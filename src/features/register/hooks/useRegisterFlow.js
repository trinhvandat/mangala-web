import { useMemo, useState } from "react";
import {
  completePasskeyAuthentication,
  startPasskeyAuthentication,
} from "../../../api/authClient";
import { registrationComplete, registrationStart } from "../services/registerService";
import {
  authenticationCredentialToPayload,
  registrationCredentialToPayload,
  supportsWebAuthn,
  toAuthenticationPublicKeyOptions,
  toRegistrationPublicKeyOptions,
} from "../../../utils/webauthn";

const STEP = {
  INPUT: 1,
  EDUCATION: 2,
  SUCCESS: 3,
  DASHBOARD: 4,
  SIGN_IN: 5,
};

const DIALOG_MODE = {
  REGISTER: "register",
  SIGN_IN: "sign_in",
};

const STEP_PROGRESS = {
  [STEP.INPUT]: 25,
  [STEP.EDUCATION]: 66.67,
  [STEP.SUCCESS]: 100,
};

export function useRegisterFlow() {
  const [step, setStep] = useState(STEP.INPUT);
  const [email, setEmail] = useState("");
  const [signInEmail, setSignInEmail] = useState("alex.designer@agency.com");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState(DIALOG_MODE.REGISTER);
  const [startPayload, setStartPayload] = useState(null);
  const [completePayload, setCompletePayload] = useState(null);
  const [signInPayload, setSignInPayload] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const progress = useMemo(() => STEP_PROGRESS[step] || 0, [step]);

  async function onContinueInput() {
    setError("");
    if (!email.trim()) {
      setError("Please enter your business email.");
      return;
    }

    setLoading(true);
    try {
      const response = await registrationStart(email.trim());
      setStartPayload(response);
      setStep(STEP.EDUCATION);
    } catch (err) {
      setError(err.message || "Failed to start registration.");
    } finally {
      setLoading(false);
    }
  }

  function onBackToInput() {
    setError("");
    setDialogOpen(false);
    setStep(STEP.INPUT);
  }

  function onOpenDialog() {
    setError("");
    setDialogMode(DIALOG_MODE.REGISTER);
    setDialogOpen(true);
  }

  function onOpenSignInDialog() {
    setError("");
    if (!signInEmail.trim()) {
      setError("Please enter your email to sign in.");
      return;
    }
    setDialogMode(DIALOG_MODE.SIGN_IN);
    setDialogOpen(true);
  }

  function onCloseDialog() {
    if (!loading) {
      setDialogOpen(false);
    }
  }

  async function onConfirmCreatePasskey() {
    setError("");

    if (!supportsWebAuthn()) {
      setError("WebAuthn is not supported in this browser.");
      return;
    }

    if (!startPayload) {
      setError("Registration session is missing. Please restart.");
      return;
    }

    const sessionId = startPayload.sessionId;
    if (!sessionId) {
      setError("Backend did not return sessionId in start response.");
      return;
    }

    setLoading(true);
    try {
      const publicKey = toRegistrationPublicKeyOptions(startPayload);
      const credential = await navigator.credentials.create({ publicKey });
      if (!credential) {
        throw new Error("Credential creation was cancelled.");
      }

      const payload = registrationCredentialToPayload(credential, sessionId);
      const completed = await registrationComplete(payload);
      setCompletePayload(completed);
      setDialogOpen(false);
      setStep(STEP.SUCCESS);
    } catch (err) {
      setError(err.message || "Failed to complete registration.");
    } finally {
      setLoading(false);
    }
  }

  async function onConfirmSignInPasskey() {
    setError("");

    if (!supportsWebAuthn()) {
      setError("WebAuthn is not supported in this browser.");
      return;
    }

    if (!signInEmail.trim()) {
      setError("Please enter your email to sign in.");
      return;
    }

    setLoading(true);
    try {
      const startResponse = await startPasskeyAuthentication(signInEmail.trim());
      const publicKey = toAuthenticationPublicKeyOptions(startResponse);
      const assertion = await navigator.credentials.get({ publicKey });
      if (!assertion) {
        throw new Error("Authentication was cancelled.");
      }
      const payload = authenticationCredentialToPayload(assertion);
      const complete = await completePasskeyAuthentication(payload);
      setSignInPayload(complete);
      setDialogOpen(false);
      setStep(STEP.DASHBOARD);
    } catch (err) {
      setError(err.message || "Failed to sign in with passkey.");
    } finally {
      setLoading(false);
    }
  }

  async function onConfirmDialog() {
    if (dialogMode === DIALOG_MODE.SIGN_IN) {
      await onConfirmSignInPasskey();
      return;
    }
    await onConfirmCreatePasskey();
  }

  function onGoToSignIn() {
    setError("");
    setStep(STEP.SIGN_IN);
  }

  function onGoToRegister() {
    setError("");
    setStep(STEP.INPUT);
  }

  function onGoToDashboard() {
    setError("");
    setStep(STEP.DASHBOARD);
  }

  function onLogout() {
    setError("");
    setDialogOpen(false);
    setDialogMode(DIALOG_MODE.SIGN_IN);
    setStep(STEP.SIGN_IN);
  }

  return {
    step,
    email,
    setEmail,
    signInEmail,
    setSignInEmail,
    dialogOpen,
    dialogMode,
    DIALOG_MODE,
    loading,
    error,
    progress,
    startPayload,
    completePayload,
    signInPayload,
    onContinueInput,
    onBackToInput,
    onOpenDialog,
    onOpenSignInDialog,
    onCloseDialog,
    onConfirmCreatePasskey,
    onConfirmDialog,
    onGoToSignIn,
    onGoToRegister,
    onGoToDashboard,
    onLogout,
    setStep,
    STEP,
  };
}
