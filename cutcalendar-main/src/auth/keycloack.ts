import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'https://auth.deepthinking.dev',
  realm: 'cutcalendar',
  clientId: 'cutcalendar-web',
});

export default keycloak;