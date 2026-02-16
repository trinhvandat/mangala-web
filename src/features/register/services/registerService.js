import { completePasskeyRegistration, startPasskeyRegistration } from "../../../api/authClient";

export function registrationStart(email) {
  return startPasskeyRegistration(email);
}

export function registrationComplete(payload) {
  return completePasskeyRegistration(payload);
}

