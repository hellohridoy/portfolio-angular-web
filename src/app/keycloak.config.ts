import {
  AutoRefreshTokenService,
  createInterceptorCondition,
  INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
  IncludeBearerTokenCondition,
  provideKeycloak,
  UserActivityService,
  withAutoRefreshToken,
} from 'keycloak-angular';
import {environment} from '../environments/environment';


const apiCondition = createInterceptorCondition<IncludeBearerTokenCondition>({
  urlPattern: /.*/,
});

export const provideKeycloakAngular = () => [
  provideKeycloak({
    config: environment.keyCloak,
    initOptions: {
      onLoad: 'login-required',
      silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`,
      //checkLoginIframe: false,
      redirectUri: window.location.href,
    },
    features: [
      withAutoRefreshToken({
        onInactivityTimeout: 'logout'
      }),
    ],
  }),

  AutoRefreshTokenService,
  UserActivityService,

  {
    provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
    useValue: [apiCondition],
  },
];
