/**
 * @oenexa/auth-sdk — Zero-localStorage-JWT in-memory & HttpOnly BFF session manager.
 * Tokens remain strictly in memory (never written to localStorage/sessionStorage),
 * while browser sessions authenticate via HttpOnly; SameSite=Lax; Domain=.oenexa.com cookies.
 */
export interface OenexaSessionUser {
  sub: string | null;
  email: string | null;
  username: string | null;
  roles: string[];
  kycTier: string | null;
}

class InMemorySessionStore {
  private accessToken: string | null = null;
  private user: OenexaSessionUser = {
    sub: null,
    email: null,
    username: null,
    roles: [],
    kycTier: null,
  };

  setSession(token: string | null, user: Partial<OenexaSessionUser>) {
    this.accessToken = token && token.trim().length > 0 ? token.trim() : null;
    this.user = {
      sub: user.sub ?? this.user.sub,
      email: user.email ?? null,
      username: user.username ?? (user.email ? user.email.split('@')[0] : null),
      roles: user.roles ?? ['ROLE_USER'],
      kycTier: user.kycTier ?? null,
    };
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  getUser(): OenexaSessionUser {
    return { ...this.user };
  }

  isAuthenticated(): boolean {
    return Boolean(this.accessToken || this.user.email || this.user.sub);
  }

  clear() {
    this.accessToken = null;
    this.user = {
      sub: null,
      email: null,
      username: null,
      roles: [],
      kycTier: null,
    };
  }
}

export const oenexaSessionStore = new InMemorySessionStore();

export async function hydrateBffSession(apiBaseUrl = ''): Promise<OenexaSessionUser | null> {
  try {
    const res = await fetch(`${apiBaseUrl}/api/v1/auth/me`, {
      method: 'GET',
      credentials: 'include',
    });
    if (!res.ok) {
      return null;
    }
    const data = await res.json();
    oenexaSessionStore.setSession(oenexaSessionStore.getAccessToken(), {
      sub: data.uuid || data.sub || data.userId || null,
      email: data.email || null,
      username: data.username || data.email?.split('@')[0] || 'User',
      roles: Array.isArray(data.roles) ? data.roles : ['ROLE_USER'],
      kycTier: data.kycTier || data.kyc_tier || null,
    });
    return oenexaSessionStore.getUser();
  } catch {
    return null;
  }
}
