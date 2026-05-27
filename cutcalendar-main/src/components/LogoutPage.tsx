import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useKeycloak } from '@react-keycloak/web';

const LogoutPage = ({ setIsLoggingOut }: { setIsLoggingOut: (value: boolean) => void }) => {
  const { keycloak } = useKeycloak();
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoggingOut(true); // Indica que el logout está en curso
    if (keycloak) {
      keycloak
        .logout({ redirectUri: window.location.origin })
        .then(() => {
          console.log('Usuario desconectado exitosamente.');
          setIsLoggingOut(false); // Finaliza el estado de logout
        })
        .catch((error) => {
          console.error('Error al cerrar sesión:', error);
          setIsLoggingOut(false); // Finaliza el estado de logout incluso en caso de error
        });
    } else {
      console.warn('Keycloak no está inicializado. Redirigiendo manualmente.');
      setIsLoggingOut(false); // Finaliza el estado de logout
      navigate('/');
    }
  }, [keycloak, navigate, setIsLoggingOut]);

  return <div>Logging out...</div>;
};

export default LogoutPage;

