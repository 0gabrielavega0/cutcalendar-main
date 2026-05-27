import { Layout, Menu, Affix } from 'antd';
import { NavLink } from 'react-router-dom';
import { useKeycloak } from '@react-keycloak/web';
import { useEffect, useState, useRef } from 'react';

const { Header } = Layout;

const items = [
  { key: 1, label: 'Listado de Barberos', path: '/', necesitaSerBarbero: false, necesitaSerAdmin: false },
  { key: 2, label: 'Solicitudes de Citas', path: '/appointmentrequests', necesitaSerBarbero: true, necesitaSerAdmin: false },
//   { key: 3, label: 'Administración de Usuarios', path: '/usermanagement', necesitaSerBarbero: false, necesitaSerAdmin: true },
  { key: 4, label: 'Perfil del Barbero', path: '/barberprofile', necesitaSerBarbero: true, necesitaSerAdmin: false },
  { key: 5, label: 'Cerrar Sesión', path: '/logout', necesitaSerBarbero: false, necesitaSerAdmin: false },
];

const SimpleMenu = () => {
  const [esBarbero, setEsBarbero] = useState(false);
  const [esAdmin, setEsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const headerRef = useRef(null);
  const { keycloak } = useKeycloak();

  useEffect(() => {
    const fetchRoles = async () => {
      if (keycloak) {
        let retries = 0;
        const maxRetries = 10;
        const retryDelay = 1000;

        while (retries < maxRetries) {
          try {
            //console.log(`Intentando cargar roles desde Keycloak (Intento ${retries + 1})`);

            await keycloak.loadUserInfo();
            
            // const token = keycloak.token;
  
            // console.log(token)
            // // Llamada a la API REST de Keycloak
            // const response = await fetch(
            //   "https://auth.deepthinking.dev/admin/realms/cutcalendar/users", 
            //   {
            //     method: "GET",
            //     headers: {
            //       "Authorization": `Bearer ${token}`,
            //       "cache-contro": "no-cache",
            //       "Content-Type": "application/json",
            //     },
            //   }
            // );
        
            // const users = await response.json();
            // console.log(users)



			//console.log(keycloak.tokenParsed?.sub);

            const tieneRolBarbero = keycloak.hasRealmRole('Barbero');
            const tieneRolAdmin = keycloak.hasRealmRole('admin');

            setEsBarbero(tieneRolBarbero);
            setEsAdmin(tieneRolAdmin);
            setLoading(false);
            return;
          } catch (error) {
            console.error('Error al cargar roles desde Keycloak:', error);
          }

          retries++;
          await new Promise((resolve) => setTimeout(resolve, retryDelay));
        }

        console.error('No se pudieron cargar los roles después de varios intentos.');
        setLoading(false);
      }
    };

    fetchRoles();
  }, [keycloak]);

  if (loading) {
    return (
      <Layout>
        <Affix offsetTop={0}>
          <Header ref={headerRef} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ color: 'white' }}>Cargando roles...</div>
          </Header>
        </Affix>
      </Layout>
    );
  }

  return (
    <Layout>
      <Affix offsetTop={0}>
        <Header
          ref={headerRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center', // Agrega esta línea
          }}
        >
          <Menu
            theme="dark"
            mode="horizontal"
            defaultSelectedKeys={['1']}
            // Elimina o ajusta el estilo del menú
          >
            {items.map((item) =>
              (item.necesitaSerBarbero && esBarbero) ||
              (item.necesitaSerAdmin && esAdmin) ||
              (!item.necesitaSerBarbero && !item.necesitaSerAdmin) ? (
                <Menu.Item key={item.key}>
                  <NavLink to={item.path}>{item.label}</NavLink>
                </Menu.Item>
              ) : null
            )}
          </Menu>
        </Header>
      </Affix>
    </Layout>
  );
};

export default SimpleMenu;
