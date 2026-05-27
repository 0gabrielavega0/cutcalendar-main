import { useState, useEffect } from 'react';
import { Row, Col, Card, Typography, Rate, Button, Modal, DatePicker, message } from 'antd';
import logo from '../assets/logo.png';
import { useKeycloak } from '@react-keycloak/web';

const { Title, Text } = Typography;

interface Barber {
  id: number;
  nombre: string;
  rating: number;
  descripcion: string;
  horario: string;
  precio: string;
  foto_perfil: string;
}

const BarberList = () => {
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDateTime, setSelectedDateTime] = useState<any>(null);
  const { keycloak } = useKeycloak();

  // Obtener el ID del usuario
  const usuario_id = keycloak.tokenParsed?.sub;

  // Obtener el nombre del usuario
  const nombre_usuario = keycloak.tokenParsed?.name || keycloak.tokenParsed?.preferred_username || 'Usuario';

  // Fetch barbers data from the API
  useEffect(() => {
	const fetchBarbers = async () => {
	  try {
		const response = await fetch('https://n8n.deepthinking.dev/webhook/empleados');
		if (!response.ok) {
		  throw new Error('Failed to fetch barbers');
		}
		const data = await response.json();
		// Ordenar por rating descendente
		const sortedData = data.sort((a: Barber, b: Barber) => Number(a.precio) - Number(b.precio));
		setBarbers(sortedData);
	  } catch (error) {
		message.error('Error fetching barbers: ' + (error as Error).message);
	  }
	};
  
	fetchBarbers();
  }, []);
  

  const handleOpenModal = (barber: Barber) => {
    setSelectedBarber(barber);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedBarber(null);
    setSelectedDateTime(null);
  };

  const handleScheduleAppointment = async () => {
    if (!selectedDateTime || !usuario_id || !selectedBarber) {
      message.warning('Por favor seleccione un dia, una hora y un barbero.');
      return;
    }

    const appointmentData = {
      empleado_id: selectedBarber.id, // Use selected barbers' id
      usuario_id: usuario_id,
      nombre_usuario: nombre_usuario, // Agregado: Nombre del usuario
      fecha: selectedDateTime.format('YYYY-MM-DD'),
      hora: selectedDateTime.format('HH:mm:ss'),
      estado: 'pendiente',
    };

    try {
      const response = await fetch('https://n8n.deepthinking.dev/webhook/citas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData),
      });


      if (!response.ok) {
        throw new Error('Failed to schedule appointment');
      }

      message.success(`Cita agendada exitosamente con ${selectedBarber.nombre} para el ${selectedDateTime.format('DD/MM/YYYY HH:mm')}`);
      handleCloseModal();
    } catch (error) {
      message.error('Error al agendar la cita: ' + (error as Error).message);
    }
  };

  return (
    <div style={{ padding: '5px' }}>
      <Text strong style={{ fontSize: '18px', color: 'white' }}>
        Nuestros talentosos barberos
      </Text>
      <div style={{ textAlign: 'center', marginBottom: '5px' }}>
        <img
          src={logo}
          alt="Logo Cut Calendar"
          style={{ height: '250px', marginBottom: '5px' }}
        />
      </div>
      <Row gutter={[16, 16]}>
        {barbers.map((barber, index) => (
          <Col xs={24} sm={12} md={8} lg={6} key={index}>
            <Card
              hoverable
              style={{
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
              }}
              bodyStyle={{ padding: '16px' }}
            >
              {(keycloak.hasRealmRole('admin') || !keycloak.hasRealmRole('Barbero')) && (
                <Button
                  type="primary"
                  block
                  style={{ borderRadius: '5px', fontWeight: 'bold' }}
                  onClick={() => handleOpenModal(barber)}
                >
                  Agendar una Cita
                </Button>
              )}

              <div style={{ textAlign: 'center', marginBottom: '16px', marginTop: '10px' }}>
                <img
                  src={barber.foto_perfil}
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    backgroundColor: '#f0f0f0',
                    margin: '0 auto 8px',
                  }}
                  alt={barber.nombre}
                />
                <Title level={4} style={{ margin: 0 }}>
                  {barber.nombre}
                </Title>
                <Rate disabled value={barber.rating} style={{ fontSize: '16px' }} />
              </div>
              <Text style={{ display: 'block', marginBottom: '12px', textAlign: 'center' }}>
                {barber.descripcion}
              </Text>
              {/* <Text strong style={{ display: 'block', marginBottom: '4px' }}>
                Horario: <Text>{barber.horario}</Text>
              </Text> */}
              <Text strong style={{ display: 'block', marginBottom: '16px' }}>
                Precio: <Text>RD${barber.precio} por corte</Text>
              </Text>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal for scheduling appointment */}
      <Modal
        title={`Agendar una cita con ${selectedBarber?.nombre}`}
        visible={isModalVisible}
        onCancel={handleCloseModal}
        onOk={handleScheduleAppointment}
        okText="Confirmar"
        cancelText="Cancelar"
      >
        <p>Seleccione un dia y hora para la cita:</p>
        <DatePicker
          showTime
          style={{ width: '100%' }}
          onChange={(date) => setSelectedDateTime(date)}
          placeholder="Seleccionar dia y hora"
        />
      </Modal>
    </div>
  );
};

export default BarberList;

