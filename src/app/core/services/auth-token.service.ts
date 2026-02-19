import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import {KeycloakTokenPayload} from "../../shared/models/keycloak_token_payload.model";
import {jwtDecode} from "jwt-decode";

@Injectable({ providedIn: 'root' })
export class AuthTokenService {
  private cachedUserInfo?: KeycloakTokenPayload;
  constructor(
    private readonly keycloak: Keycloak
  ) {}

  getAccessToken(): string | null {
    const token = this.keycloak.token;
    if (!token) {
      console.warn('Keycloak token not found');
      return null;
    }
    return token;
  }

  /**
   * Decode the token and return user info
   */
  getUserInfo(): KeycloakTokenPayload | null {
    // Return cached version if available
    if (this.cachedUserInfo) return this.cachedUserInfo;

    const token = this.getAccessToken();
    if (!token) return null;

    try {
      this.cachedUserInfo = jwtDecode<KeycloakTokenPayload>(token);
      return this.cachedUserInfo;
    } catch (error) {
      console.error('Failed to decode Keycloak token', error);
      return null;
    }
  }


  async refreshToken(minValiditySeconds: number = 30): Promise<void> {
    try {
      await this.keycloak.updateToken(minValiditySeconds);
    } catch (error) {
      console.error('Failed to refresh Keycloak token', error);
    }
  }


  hasRole(role: string): boolean {
    const user = this.getUserInfo();
    return user?.realm_access?.roles?.includes(role) ?? false;
  }
}
