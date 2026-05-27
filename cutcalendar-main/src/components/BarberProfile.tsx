import { useState, useEffect } from 'react';
import { Typography, Input, Upload, Button, Form, notification, Rate, Modal } from 'antd';
import { UploadOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import axios from 'axios';
import { useKeycloak } from '@react-keycloak/web';

const { Text } = Typography;
const { confirm } = Modal;

const BarberProfile = () => {
  const { keycloak } = useKeycloak();
  const [profile, setProfile] = useState({
    id: 0,
    name: '',
    description: '',
    price: 0,
    keycloak_user_id: '',
    rating: 0,
    profileImage: null,
  });

  const keycloakId = keycloak.tokenParsed?.sub;
  const [isNew, setIsNew] = useState(true); // Flag to determine if it's a new or existing employee

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get('https://n8n.deepthinking.dev/webhook/empleados');
        const employee = data.find((emp: any) => emp.keycloak_user_id === keycloakId);
        if (employee) {
          setProfile({
            id: employee.id,
            name: employee.nombre,
            description: employee.descripcion,
            price: employee.precio,
            keycloak_user_id: employee.keycloak_user_id,
            rating: employee.rating,
            profileImage: employee.foto_perfil,
          });
          setIsNew(false);
        } else {
          setIsNew(true);
        }
      } catch (error) {
        notification.error({ message: 'Error fetching profile data' });
      }
    };

    fetchData();
  }, [keycloakId]);

  const handleChange = (field: any, value: any) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const getBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleUpload = async (info: any) => {
    if (info.file.status === 'uploading' || info.file.originFileObj) {
      const file = info.file.originFileObj;
      try {
        const base64Image = await getBase64(file);
        if (!base64Image.startsWith('data:image/')) {
          notification.error({ message: 'Formato de imagen no válido' });
          return;
        }
        handleChange('profileImage', base64Image);
        notification.success({ message: 'Imagen cargada correctamente' });
      } catch (error) {
        notification.error({ message: 'Error al procesar la imagen' });
      }
    }
  };

  const handleSave = async () => {
    try {
      const payload = {
        nombre: profile.name,
        descripcion: profile.description,
        precio: profile.price,
        rating: profile.rating,
        foto_perfil: profile.profileImage,
        keycloak_user_id: keycloakId,
      };

      if (isNew) {
        await axios.post('https://n8n.deepthinking.dev/webhook/empleados', payload);
        notification.success({ message: 'Empleado creado correctamente' });
        setIsNew(false);
      } else {
        await axios.put(
          `https://n8n.deepthinking.dev/webhook/empleados/${profile.id}`,
          payload
        );
        notification.success({ message: 'Perfil actualizado correctamente' });
      }
    } catch (error) {
      notification.error({ message: 'Error al guardar el perfil' });
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(
        `https://n8n.deepthinking.dev/webhook/6af5cbcd-f724-4277-9481-730828f35501/empleados/${profile.id}`
      );
      notification.success({ message: 'Perfil eliminado correctamente' });
      setProfile({
        id: 0,
        name: '',
        description: '',
        price: 0,
        keycloak_user_id: '',
        rating: 0,
        profileImage: null,
      });
      setIsNew(true);
    } catch (error) {
      notification.error({ message: 'Error al eliminar el perfil' });
    }
  };

  const showDeleteConfirm = () => {
    confirm({
      title: '¿Estás seguro de que deseas eliminar este perfil?',
      icon: <ExclamationCircleOutlined />,
      content: 'Esta acción no se puede deshacer.',
      okText: 'Sí',
      okType: 'danger',
      cancelText: 'No',
      onOk: handleDelete,
    });
  };

  return (
    <div style={{ padding: '5px', backgroundColor: '#333', minHeight: '100vh' }}>
      <Text strong style={{ fontSize: '18px', color: 'white' }}>
        {isNew ? 'Crear Perfil de Barbero' : 'Actualizar Perfil de Barbero'}
      </Text>
      <div style={{ textAlign: 'center', marginBottom: '5px' }}>
        {profile.profileImage ? (
          <img
            src={profile.profileImage}
            alt="Profile"
            style={{ height: '200px', marginBottom: '10px', borderRadius: '50%' }}
          />
        ) : (
          <img
            src={'/placeholder-profile.png'}
            alt="Placeholder"
            style={{ height: '200px', marginBottom: '10px', borderRadius: '50%' }}
          />
        )}
      </div>
      <Form layout="vertical" style={{ marginBottom: '30px' }}>
        <Form.Item label={<span style={{ color: 'white' }}>Nombre</span>}>
          <Input
            value={profile.name}
            onChange={(e) => handleChange('name', e.target.value)}
            style={{ color: 'white', backgroundColor: '#444', borderColor: '#666' }}
          />
        </Form.Item>
        <Form.Item label={<span style={{ color: 'white' }}>Descripción</span>}>
          <Input
            value={profile.description}
            onChange={(e) => handleChange('description', e.target.value)}
            style={{ color: 'white', backgroundColor: '#444', borderColor: '#666' }}
          />
        </Form.Item>
        <Form.Item label={<span style={{ color: 'white' }}>Precio</span>}>
          <Input
            value={profile.price}
            onChange={(e) => handleChange('price', e.target.value)}
            style={{ color: 'white', backgroundColor: '#444', width: '100%', borderColor: '#666' }}
          />
        </Form.Item>
        <Form.Item label={<span style={{ color: 'white' }}>Rating</span>}>
          <Rate
            value={profile.rating}
            onChange={(value) => handleChange('rating', value)}
            style={{ color: '#FFD700' }}
            disabled
          />
        </Form.Item>
        <Form.Item label={<span style={{ color: 'white' }}>Foto de Perfil</span>}>
          <Upload
            name="file"
            listType="picture"
            maxCount={1}
            showUploadList={true}
            beforeUpload={() => true}
            onChange={handleUpload}
          >
            <Button icon={<UploadOutlined />} style={{ color: 'white', backgroundColor: '#444' }}>
              Subir Imagen
            </Button>
          </Upload>
        </Form.Item>
      </Form>

      <Button
        type="primary"
        onClick={handleSave}
        style={{ backgroundColor: '#1A73E8', borderColor: '#1669BB', marginRight: '10px' }}
      >
        {isNew ? 'Crear Perfil' : 'Guardar Cambios'}
      </Button>

      {!isNew && (
        <Button
          danger
          onClick={showDeleteConfirm}
          style={{  color: 'white', backgroundColor: '#E53E3E', borderColor: '#C53030' }}
        >
          Eliminar Perfil
        </Button>
      )}
    </div>
  );
};

export default BarberProfile;
