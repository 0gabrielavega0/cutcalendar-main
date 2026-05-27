import { useState, useEffect } from 'react';
import { Table, Button, Switch, Typography, message } from 'antd';
import logo from '../assets/logo.png';
import { useKeycloak } from '@react-keycloak/web';

const { Text } = Typography;

const fetchBarbers = async () => {
	try {
	  const response = await fetch('https://n8n.deepthinking.dev/webhook/empleados');
	  if (!response.ok) {
		throw new Error('Failed to fetch barbers');
	  }
	  const data = await response.json();
	  return data
	} catch (error) {
	  message.error('Error fetching barbers: ' + (error as Error).message);
	}
  };

const fetchAppointments = async (): Promise<any[]> => {
  try {
    const response = await fetch('https://n8n.deepthinking.dev/webhook/citas', {});
    if (!response.ok) {
      throw new Error('Error en la respuesta del servidor');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching appointments:', error);
    message.error('Error al cargar las citas');
    return [];
  }
};

const fetchPreference = async (empleado_id: string): Promise<any> => {
  try {
    const response = await fetch('https://n8n.deepthinking.dev/webhook/preferencias');
    if (!response.ok) {
      throw new Error('Error al cargar preferencias');
    }
    const data = await response.json();
    const preference = data.find(
      (pref: any) => pref.empleado_id === empleado_id && pref.llave === 'AUTO_ACEPTAR_CITAS'
    );
    return preference || null;
  } catch (error) {
    console.error('Error fetching preferences:', error);
    return null;
  }
};

const savePreference = async (preference: { empleado_id: number; llave: string; valor: string }) => {
  try {
    const response = await fetch('https://n8n.deepthinking.dev/webhook/preferencias', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(preference),
    });
    if (!response.ok) {
      throw new Error('Error al guardar preferencias');
    }
  } catch (error) {
    console.error('Error saving preference:', error);
    message.error('Error al guardar las preferencias');
  }
};

const updatePreference = async (id: string, empleado_id:number, valor: string) => {
  try {
    const response = await fetch(
      `https://n8n.deepthinking.dev/webhook/e235eb7f-9c5d-42ce-95dd-8589c09a4e65/preferencias/${id}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
			empleado_id: empleado_id,
			llave: "AUTO_ACEPTAR_CITAS",
			valor: valor
		}),
      }
    );
    if (!response.ok) {
      throw new Error('Error al actualizar preferencias');
    }
  } catch (error) {
    console.error('Error updating preference:', error);
    message.error('Error al actualizar las preferencias');
  }
};

const updateAppointmentStatusAPI = async (
  id: string,
  estado: 'aprobada' | 'rechazada'
): Promise<{ success: boolean }> => {
  try {
    const response = await fetch(
      `https://n8n.deepthinking.dev/webhook/e235eb7f-9c5d-42ce-95dd-8589c09a4e65/citas_actualizar_estado/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify({ estado }),
        headers: { 'Content-Type': 'application/json' },
      }
    );

    if (!response.ok) {
      throw new Error('Error al actualizar el estado de la cita');
    }

    return { success: true };
  } catch (error) {
    console.error('Error updating appointment status:', error);
    message.error('Error al actualizar el estado de la cita');
    return { success: false };
  }
};

const AppointmentRequests = () => {
  const [autoAccept, setAutoAccept] = useState(false);
  const [empleadoId, setEmpleadoId] = useState<number>(0);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [preferenceId, setPreferenceId] = useState<string | null>(null);
  const { keycloak } = useKeycloak();

  const fetchEmpleadoId = async () => {
	try {
	  const employees = await fetchBarbers();
	  if (!employees) throw new Error('No employees data returned');
  
	  const employee = employees.find(
		(employee: any) => employee.keycloak_user_id === keycloak.tokenParsed?.sub
	  );
  
	  if (!employee) {
		throw new Error('Employee not found');
	  }
  
	  setEmpleadoId(Number(employee.id));
	} catch (error) {
	  console.error('Error fetching empleadoId:', error);
	  message.error('Error al obtener el ID del empleado, favor completar el perfil: ' + (error as Error).message);
	}
  };
  
  useEffect(() => {
	const fetchData = async () => {
	  if (keycloak.authenticated) {
		await fetchEmpleadoId(); // Solo obtiene el empleadoId
	  }
	};
  
	fetchData();
  }, [keycloak]);
  
  useEffect(() => {
	const loadData = async () => {
	  if (empleadoId) { // Solo se ejecuta cuando empleadoId está disponible
		await loadAppointments();
		await loadPreferences();
	  }
	};
  
	loadData();
  }, [empleadoId]);
  
  

  const loadAppointments = async () => {
    if (!keycloak.authenticated) {
      message.error('Usuario no autenticado');
      return;
    }

    await keycloak.loadUserInfo();
    const userId = keycloak.tokenParsed?.sub;

    if (userId && keycloak.token) {
      const allAppointments = await fetchAppointments();
      const filteredAppointments = allAppointments.filter(
        (appointment: any) => appointment.keycloak_user_id === userId
      );
      setAppointments(filteredAppointments);
    } else {
      message.error('No se pudo obtener el ID del usuario o el token');
    }
  };

  const loadPreferences = async () => {
	if (!keycloak.authenticated) {
	  message.error('Usuario no autenticado');
	  return;
	}
  
	if (!empleadoId) {
	  message.warning('Empleado ID no está disponible todavía');
	  return;
	}
  
	const preference = await fetchPreference(empleadoId.toString());
  
	if (preference) {
	  setAutoAccept(preference.valor === 'true');
	  setPreferenceId(preference.id);
  
	  if (preference.valor === 'true') {
		// Asegúrate de que las citas están cargadas antes de ejecutar la aceptación automática
		if (appointments.length > 0) {
		  await autoAcceptAppointmentsRequests();
		} else {
		  // Espera a que se carguen las citas y luego ejecuta
		  const allAppointments = await fetchAppointments();
		  setAppointments(allAppointments);
		  const pendingAppointments = allAppointments.filter((appointment) => appointment.estado === 'pendiente');
		  for (const appointment of pendingAppointments) {
			await handleAccept(appointment);
		  }
		}
	  }
	} else {
	  await savePreference({
		empleado_id: empleadoId,
		llave: 'AUTO_ACEPTAR_CITAS',
		valor: 'false',
	  });
	}
  };

  const handleAccept = async (record: any) => {
    message.loading({ content: `Procesando aceptación de cita para ${record.nombre_usuario}...`, key: record.id });
    const response = await updateAppointmentStatusAPI(record.id, 'aprobada');
    if (response.success) {
      message.success({ content: `Cita aprobada para ${record.nombre_usuario}`, key: record.id });
      await loadAppointments(); // Refresca la lista de citas
    } else {
      message.error({ content: `Error al aprobar cita para ${record.nombre_usuario}`, key: record.id });
    }
  };

  const handleReject = async (record: any) => {
    message.loading({ content: `Procesando rechazo de cita para ${record.nombre_usuario}...`, key: record.id });
    const response = await updateAppointmentStatusAPI(record.id, 'rechazada');
    if (response.success) {
      message.success({ content: `Cita rechazada para ${record.nombre_usuario}`, key: record.id });
      await loadAppointments(); // Refresca la lista de citas
    } else {
      message.error({ content: `Error al rechazar cita para ${record.nombre_usuario}`, key: record.id });
    }
  };

  const handleAutoAcceptChange = async (checked: boolean) => {
    setAutoAccept(checked);
    const valor = checked ? 'true' : 'false';

    if (preferenceId) {
      await updatePreference(preferenceId, empleadoId, valor);
    } else {
      if (empleadoId) {
        await savePreference({ empleado_id: empleadoId, llave: 'AUTO_ACEPTAR_CITAS', valor });
      }
    }

    if (checked) {
		await autoAcceptAppointmentsRequests();
    }
  };

  const autoAcceptAppointmentsRequests = async () => {
	const pendingAppointments = appointments.filter((appointment) => appointment.estado === 'pendiente');
	for (const appointment of pendingAppointments) {
	  await handleAccept(appointment);
	}
  }

  const columns = [
    {
      title: 'Cliente',
      dataIndex: 'nombre_usuario',
      key: 'nombre_usuario',
    },
    {
      title: 'Fecha y Hora de Solicitud',
      dataIndex: 'fecha_creacion',
      key: 'fecha_creacion',
      render: (text: string) => new Date(text).toLocaleString(),
    },
    {
      title: 'Fecha y Hora de Cita',
      dataIndex: 'fecha_hora',
      key: 'fecha_hora',
      render: (text: string) => new Date(text).toLocaleString(),
    },
    {
      title: 'Estado',
      dataIndex: 'estado',
      key: 'estado',
      render: (status: string) => (
        <span
          style={{
            textTransform: 'capitalize',
            color:
              status === 'aprobada'
                ? 'green'
                : status === 'rechazada'
                ? 'red'
                : 'orange',
          }}
        >
          {status}
        </span>
      ),
    },
    {
      title: 'Acciones',
      key: 'actions',
      render: (_: any, record: any) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            type="primary"
            style={{ borderColor: 'black' }}
            onClick={() => handleAccept(record)}
            disabled={record.estado !== 'pendiente'}
          >
            Aceptar
          </Button>
          <Button
            type="primary"
            danger
            style={{ borderColor: 'black' }}
            onClick={() => handleReject(record)}
            disabled={record.estado !== 'pendiente'}
          >
            Rechazar
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div style={{ padding: '5px' }}>
      <Text strong style={{ fontSize: '18px', color: 'white' }}>
        Solicitudes de Citas
      </Text>
      <div style={{ textAlign: 'center', marginBottom: '5px' }}>
        <img
          src={logo}
          alt="Logo Cut Calendar"
          style={{ height: '250px', marginBottom: '10px' }}
        />
      </div>
      <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Switch checked={autoAccept} onChange={handleAutoAcceptChange} />
        <span>Aceptar automáticamente</span>
      </div>
      <Table
        columns={columns}
        dataSource={appointments.map((appointment) => ({ ...appointment, key: appointment.id }))}
        style={{ marginTop: '20px' }}
      />
    </div>
  );
};

export default AppointmentRequests;
