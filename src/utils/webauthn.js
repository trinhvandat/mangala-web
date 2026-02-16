export function supportsWebAuthn() {
  return (
    typeof window !== "undefined" &&
    !!window.PublicKeyCredential &&
    !!navigator.credentials
  );
}

export function base64UrlToBuffer(base64Url) {
  const normalized = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export function bufferToBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export function toRegistrationPublicKeyOptions(startResponse) {
  return {
    rp: startResponse.rp,
    user: {
      ...startResponse.user,
      id: base64UrlToBuffer(startResponse.user.id),
    },
    challenge: base64UrlToBuffer(startResponse.challenge),
    pubKeyCredParams: (startResponse.pubKeyCredParams || []).map((item) => ({
      type: item.type,
      alg: item.alg,
    })),
    timeout: startResponse.timeout,
    excludeCredentials: (startResponse.excludeCredentials || []).map((item) => ({
      type: item.type,
      id: base64UrlToBuffer(item.id),
      transports: item.transports,
    })),
    authenticatorSelection: startResponse.authenticatorSelection || undefined,
    attestation: startResponse.attestation || "none",
  };
}

export function registrationCredentialToPayload(credential, sessionId) {
  const transports =
    typeof credential.response.getTransports === "function"
      ? credential.response.getTransports()
      : [];

  return {
    sessionId,
    credential: {
      id: credential.id,
      rawId: bufferToBase64Url(credential.rawId),
      type: credential.type,
      response: {
        clientDataJSON: bufferToBase64Url(credential.response.clientDataJSON),
        attestationObject: bufferToBase64Url(credential.response.attestationObject),
        transports,
      },
    },
    authenticatorAttachment: credential.authenticatorAttachment || null,
    clientExtensionResults: credential.getClientExtensionResults?.() || {},
  };
}

export function toAuthenticationPublicKeyOptions(startResponse) {
  return {
    challenge: base64UrlToBuffer(startResponse.challenge),
    rpId: startResponse.rpId,
    timeout: startResponse.timeout,
    userVerification: startResponse.userVerification || "required",
    allowCredentials: (startResponse.allowCredentials || []).map((item) => ({
      type: item.type,
      id: base64UrlToBuffer(item.id),
    })),
  };
}

export function authenticationCredentialToPayload(assertion) {
  return {
    credentialId: assertion.id,
    authenticatorData: bufferToBase64Url(assertion.response.authenticatorData),
    clientDataJSON: bufferToBase64Url(assertion.response.clientDataJSON),
    signature: bufferToBase64Url(assertion.response.signature),
    userHandle: assertion.response.userHandle
      ? bufferToBase64Url(assertion.response.userHandle)
      : null,
  };
}

