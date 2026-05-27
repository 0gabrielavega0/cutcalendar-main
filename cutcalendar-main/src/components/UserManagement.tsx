import { useState } from 'react';
import { Table, Switch, Input, Typography, message } from 'antd';
import logo from '../assets/logo.png';

const { Text } = Typography;

const fakeApiCall = (userId: string, permission: boolean): Promise<{ success: boolean }> => {
	console.log(userId, permission)
  return new Promise((resolve) => {
    setTimeout(() => {
      const isSuccess = Math.random() > 0.2; // 80% de probabilidad de éxito
      resolve({ success: isSuccess });
    }, 1000); // Simula un retraso de 1 segundo
  });
};

const UserManagement = () => {
  const [searchText, setSearchText] = useState('');
  const [users, setUsers] = useState([
    {
      key: '1',
      name: 'Juan Pérez',
      email: 'juan@example.com',
      isBarber: false,
    },
    {
      key: '2',
      name: 'María García',
      email: 'maria@example.com',
      isBarber: true,
    },
    {
      key: '3',
      name: 'Carlos Rodríguez',
      email: 'carlos@example.com',
      isBarber: false,
    },
  ]);

  const handlePermissionChange = async (userId: string, permission: boolean) => {
    message.loading({ content: `Actualizando permisos...`, key: userId });
    const response = await fakeApiCall(userId, permission);

    if (response.success) {
      message.success({ content: `Permiso actualizado correctamente.`, key: userId });
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.key === userId ? { ...user, isBarber: permission } : user
        )
      );
    } else {
      message.error({ content: `Error al actualizar el permiso. Intenta nuevamente.`, key: userId });
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: 'Nombre',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Permiso de Barbero',
      key: 'isBarber',
      render: (_: any, record: any) => (
        <Switch
          checked={record.isBarber}
          onChange={(checked) => handlePermissionChange(record.key, checked)}
        />
      ),
    },
  ];

  return (
    <div style={{ padding: '5px' }}>
	  <Text strong style={{ fontSize: '18px', color: 'white' }}>
	  	Administración de Usuarios
      </Text>
	  <div style={{ textAlign: 'center', marginBottom: '5px' }}>
        <img
          src={logo}
          alt="Logo Cut Calendar"
          style={{ height: '250px', marginBottom: '10px' }}
        />
      </div>
      <Input
	  	placeholder='Buscar...'
        style={{ marginBottom: '20px', width: '100%' }}
        onChange={(e) => setSearchText(e.target.value)}
      />
      <Table
        columns={columns}
        dataSource={filteredUsers}
        pagination={false}
        style={{ marginTop: '20px' }}
      />
    </div>
  );
};

export default UserManagement;
