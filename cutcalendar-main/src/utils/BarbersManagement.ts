import { useKeycloak } from '@react-keycloak/web';

const { keycloak } = useKeycloak();
export async function getBarbers() {
    try {
  
      const token = keycloak.token;
  
      // Llamada a la API REST de Keycloak
      const response = await fetch(
        "https://auth.deepthinking.dev/auth/admin/realms/cutcalendar/users", 
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
  
      const users = await response.json();
      console.log(users)
      // Filtrar usuarios con el rol "barbero"
    //   const barbers = users.filter((user:string) =>
    //     user.realmRoles?.includes("barbero")
    //   );
  
      return users;
    } catch (error) {
      console.error("Error fetching barbers:", error);
    }
  }