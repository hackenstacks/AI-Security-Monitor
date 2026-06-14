let cachedAccessToken: string | null = null;
let currentEmail: string | null = null;
let tokenClient: any = null;

export const initAuth = (
  clientId: string,
  onAuthSuccess?: (email: string, token: string) => void,
  onAuthFailure?: () => void
) => {
  if (!clientId) {
      if (onAuthFailure) onAuthFailure();
      return;
  }
  
  if (window.google && window.google.accounts && window.google.accounts.oauth2) {
      tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'https://www.googleapis.com/auth/drive.file',
        callback: (tokenResponse: any) => {
            if (tokenResponse && tokenResponse.access_token) {
                cachedAccessToken = tokenResponse.access_token;
                // Try to infer email or just report success
                currentEmail = 'Direct Auth Complete';
                if (onAuthSuccess) onAuthSuccess(currentEmail, cachedAccessToken);
            } else {
                if (onAuthFailure) onAuthFailure();
            }
        },
      });
  }
};

export const googleSignIn = async (clientId?: string, emailHint?: string): Promise<{ email: string; accessToken: string } | null> => {
  if (!clientId) {
    alert("The automated Google Sign-In backend provisioning failed due to a missing project location error in AI Studio. Without an OAuth Client ID, this standard Google button cannot initialize the authentication flow.");
    return null;
  }

  return new Promise((resolve, reject) => {
      try {
        if (!window.google) throw new Error("Google SDK not loaded");
        
        tokenClient = window.google.accounts.oauth2.initTokenClient({
            client_id: clientId,
            scope: 'https://www.googleapis.com/auth/drive.file',
            callback: (tokenResponse: any) => {
                if (tokenResponse && tokenResponse.access_token) {
                    cachedAccessToken = tokenResponse.access_token;
                    currentEmail = emailHint || 'User Connected';
                    resolve({ email: currentEmail, accessToken: cachedAccessToken });
                } else {
                    reject(new Error('Authentication failed or cancelled'));
                }
            },
            ...(emailHint ? { login_hint: emailHint } : {})
        });

        tokenClient.requestAccessToken();
      } catch (err) {
        console.error('Sign in error:', err);
        reject(err);
      }
  });
};

export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const logout = async () => {
  cachedAccessToken = null;
  currentEmail = null;
};
