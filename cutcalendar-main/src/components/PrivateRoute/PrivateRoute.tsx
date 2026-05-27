import { useKeycloak } from '@react-keycloak/web';
import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoute = ({ children }: { children: JSX.Element }) => {
  const { keycloak, initialized } = useKeycloak();
  const location = useLocation();

  useEffect(() => {
    if (initialized && keycloak && !keycloak.authenticated) {
      keycloak.login();
    }
  }, [initialized, keycloak, location]);

  // console.log(keycloak.realmAccess?.roles.some((role) => role === "Barbero"));
  // keycloak.authenticated ?? console.log(keycloak.authenticated);
  // keycloak.authenticated ?? console.log(keycloak.realmAccess?.roles.some((role) => role === "Barbero"));

  return keycloak.authenticated ? children : keycloak && keycloak.authenticated === false && <Navigate to="/" />;
};

export default PrivateRoute;