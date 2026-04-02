const TOKEN_KEY = "hrcs_token";

const readLegacyPersistedToken = (): string | null => {
  try {
    const raw = localStorage.getItem("hrcs-auth");
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as {
      state?: { accessToken?: string | null; token?: string | null };
    };

    return parsed.state?.token ?? parsed.state?.accessToken ?? null;
  } catch {
    return null;
  }
};

export const tokenStorage = {
  get: (): string | null => localStorage.getItem(TOKEN_KEY) ?? readLegacyPersistedToken(),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  remove: () => localStorage.removeItem(TOKEN_KEY)
};

