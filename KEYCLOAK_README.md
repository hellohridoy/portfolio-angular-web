## Keycloak Integration Guide

This document explains how Keycloak is integrated in this Angular application, how to configure environments, and what to set in your Keycloak realm/client to run the app across development, staging, and production.

### Overview

- **Library**: `keycloak-angular` (wraps `keycloak-js`)
- **Provider**: App-wide configuration via `provideKeycloakAngular()` in `src/app/app.config.ts`
- **Token Attachment**: Automatic `Authorization: Bearer <token>` header for API calls to `environment.baseUrl`
- **Silent SSO**: Uses `public/silent-check-sso.html` for SSO checks
- **Auto Refresh & Inactivity**: Automatic token refresh with inactivity logout

### Key Files

- `src/app/keycloak.config.ts`: Central Keycloak setup and HTTP token attachment rule
- `src/app/app.config.ts`: Registers Keycloak provider and HTTP interceptors
- `src/environments/*.ts`: Per-environment Keycloak and API endpoints
- `public/silent-check-sso.html`: Silent SSO helper page

### Keycloak Setup

- Create network:

```bash
docker network create keycloak-net
```

- Create postgres container:

```bash
docker run -d --name postgres \
  --net keycloak-net \
  -e POSTGRES_DB=keycloak \
  -e POSTGRES_USER=keycloak \
  -e POSTGRES_PASSWORD=abc123$ \
  postgres:latest
```

- Start Keycloak container:

```bash
docker run -d --name keycloak \
  --net keycloak-net \
  -p 8080:8080 \
  -e KEYCLOAK_ADMIN=admin \
  -e KEYCLOAK_ADMIN_PASSWORD=admin \
  -e KC_DB=postgres \
  -e KC_DB_URL=jdbc:postgresql://postgres/keycloak \
  -e KC_DB_USERNAME=keycloak \
  -e KC_DB_PASSWORD=abc123$ \
  quay.io/keycloak/keycloak:latest \
  start-dev
```


### Configuration Details

1) Keycloak Provider

`src/app/keycloak.config.ts` wires up Keycloak and configures:

- `config`: Reads from `environment.keyCloak` (url, realm, clientId)
- `initOptions`:
  - `onLoad: 'login-required'`
  - `silentCheckSsoRedirectUri: <origin>/silent-check-sso.html`
  - `checkLoginIframe: false`
  - `redirectUri: window.location.href`
- `features`: `withAutoRefreshToken` with inactivity-based logout
- `INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG`: Only attach tokens for requests matching `environment.baseUrl`

2) App Registration

`src/app/app.config.ts` registers the Keycloak provider and enables DI-based HTTP interceptors. The custom `AuthInterceptor` currently does not add headers; tokens are injected via the Keycloak Angular interceptor configured above.

3) Silent SSO Page

`public/silent-check-sso.html` is required by Keycloak for silent SSO/token checks. It posts a message back to the app origin. Ensure this file is served as-is from `/silent-check-sso.html`.

### Environment Variables

Each environment file provides API endpoints and Keycloak client configuration. Update these to point to your Keycloak realm and client.

- `src/environments/environment.development.ts`
- `src/environments/environment.staging.ts`
- `src/environments/environment.prod.ts`

Shape:

```ts
export const environment = {
  apiUrl: 'https://<host>/api',
  baseUrl: 'https://<host>/',
  production: false,
  version: '1.0.0',
  enableDebug: true,
  enableHttpLogging: true,
  keyCloak: {
    url: 'https://<keycloak-host>/',
    realm: '<realm>',
    clientId: '<client-id>'
  }
};
```

Notes:

- `apiUrl` and `baseUrl` are used for API calls. The Keycloak bearer token is only attached to requests whose URL matches `baseUrl` (regex in `keycloak.config.ts`). Keep `baseUrl` aligned with your API host.
- `keyCloak.url` must include a trailing slash (e.g., `https://iam.example.com/`).

### Keycloak Server Setup

In your Keycloak Admin Console (realm: the value used in `environment.keyCloak.realm`):

1) Create a client for this SPA
- **Client Type**: Public (recommended for SPA) or set appropriate confidential settings with CORS if using a backend-for-frontend
- **Client ID**: Matches `environment.keyCloak.clientId`
- **Root URL**: Your app URL (e.g., `https://calculus-dev.bracits.net/`)
- **Valid Redirect URIs**:
  - `https://calculus-dev.bracits.net/*`
  - `https://calculus-qa.bracits.net/*`
  - `https://calculus.bracits.net/*`
- **Web Origins**: Set to `+` (All) during setup, then restrict to exact origins:
  - `https://calculus-dev.bracits.net`
  - `https://calculus-qa.bracits.net`
  - `https://calculus.bracits.net`
- **Silent SSO**: Ensure the silent check page is permitted; include `/silent-check-sso.html` under valid redirect URIs if your Keycloak version requires it explicitly.

2) Flows and Settings
- Enable Standard Flow (Authorization Code with PKCE) for modern Keycloak versions
- Disable implicit flow unless required
- Configure session and token lifespans to align with app expectations

### Running per Environment

Angular CLI configurations replace `src/environments/environment.ts` with the targeted file:

- Development: `npm start` or `ng serve` (uses `environment.development.ts`)
- Staging: `ng serve --configuration=staging`
- Production build: `ng build --configuration=production`

Ensure your `environment.*.ts` files have the correct `keyCloak` values and that the corresponding Keycloak client configuration allows the app origin and redirect URIs.

### How Token Attachment Works

- The app configures a condition so that only requests whose URL matches `environment.baseUrl` receive the `Authorization: Bearer <token>` header.
- If your API base changes, update `baseUrl` in the environment file.
- You can add more include conditions in `keycloak.config.ts` if you need to target multiple hosts.

### Using Keycloak in Components/Services

The Keycloak Angular provider registers `KeycloakService` for DI. Typical usages:

```ts
import { inject } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';

export class ExampleComponent {
  private readonly keycloak = inject(KeycloakService);

  async login() {
    await this.keycloak.login();
  }

  async logout() {
    await this.keycloak.logout();
  }

  get username(): string | undefined {
    const profile: any = this.keycloak.getKeycloakInstance().profile;
    return profile?.username;
  }
}
```

Note: The app currently has an `AuthService` placeholder; token handling and injection are managed by `keycloak-angular` configuration, not by the custom interceptor.

### Troubleshooting

- Browser redirects to Keycloak but comes back unauthenticated:
  - Check client `Valid Redirect URIs` and `Web Origins` in Keycloak
  - Verify `keyCloak.url/realm/clientId` in the active environment file
- API requests missing Authorization header:
  - Ensure requests target `environment.baseUrl` (exact host/protocol)
  - Review `INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG` condition in `keycloak.config.ts`
- Silent SSO warnings/errors:
  - Confirm `public/silent-check-sso.html` is accessible at `/silent-check-sso.html`
  - Ensure the origin is listed in client `Web Origins`

### Security Notes

- Keep SPA client public and rely on Authorization Code with PKCE
- Restrict `Web Origins` and `Redirect URIs` to exact domains in production
- Avoid logging tokens; disable `enableHttpLogging` in production environments

### References

- Keycloak Angular docs: `https://www.npmjs.com/package/keycloak-angular`
- Keycloak docs: `https://www.keycloak.org/documentation`


