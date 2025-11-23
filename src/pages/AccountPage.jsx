import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Nav, Tab } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, faShoppingBag, faHeart, faAddressCard, 
  faLock, faSignOutAlt, faTruck 
} from '@fortawesome/free-solid-svg-icons';
import Layout from '../components/Layout';

const AccountPage = () => {
  // Estado para los distintos formularios
  const [profileData, setProfileData] = useState({
    firstName: 'Juan',
    lastName: 'Pérez',
    email: 'juan.perez@ejemplo.com',
    phone: '5512345678',
    birthDate: '1990-01-15'
  });
  
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      name: 'Casa',
      street: 'Calle Principal 123',
      colony: 'Col. Centro',
      city: 'Ciudad de México',
      state: 'CDMX',
      postalCode: '06700',
      country: 'México',
      phone: '5512345678',
      isDefault: true
    },
    {
      id: 2,
      name: 'Oficina',
      street: 'Av. Reforma 456',
      colony: 'Col. Juárez',
      city: 'Ciudad de México',
      state: 'CDMX',
      postalCode: '06600',
      country: 'México',
      phone: '5587654321',
      isDefault: false
    }
  ]);
  
  const [orders, setOrders] = useState([
    {
      id: 'ORD12345',
      date: '2025-11-10',
      status: 'Entregado',
      total: 2499.98,
      items: 2
    },
    {
      id: 'ORD12346',
      date: '2025-11-05',
      status: 'En camino',
      total: 1699.99,
      items: 1
    },
    {
      id: 'ORD12347',
      date: '2025-10-28',
      status: 'Entregado',
      total: 3799.97,
      items: 3
    }
  ]);
  
  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: 'Blazer Estructurado',
      price: 1699.99,
      image: '/images/blazer-estructurado.jpg',
    },
    {
      id: 5,
      name: 'Chaqueta Bomber',
      price: 1899.99,
      image: '/images/chaqueta-bomber.jpg',
    }
  ]);
  
  // Función para manejar cambios en el formulario de perfil
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };
  
  // Función para manejar envío del formulario de perfil
  const handleProfileSubmit = (e) => {
    e.preventDefault();
    alert('Perfil actualizado correctamente');
  };
  
  // Función para eliminar dirección
  const handleRemoveAddress = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta dirección?')) {
      setAddresses(prevAddresses => prevAddresses.filter(address => address.id !== id));
    }
  };
  
  // Función para establecer dirección por defecto
  const handleSetDefaultAddress = (id) => {
    setAddresses(prevAddresses => 
      prevAddresses.map(address => ({
        ...address,
        isDefault: address.id === id
      }))
    );
    alert('Dirección establecida como predeterminada');
  };
  
  // Función para eliminar de wishlist
  const handleRemoveFromWishlist = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto de tus favoritos?')) {
      setWishlist(prevWishlist => prevWishlist.filter(item => item.id !== id));
    }
  };
  
  // Formato para precios
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  return (
    <Layout title="Mi Cuenta">
      <Container className="py-5">
        <h1 className="mb-4">Mi Cuenta</h1>
        
        <Row>
          <Tab.Container id="account-tabs" defaultActiveKey="profile">
            <Row>
              <Col md={3} className="mb-4">
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-0">
                    <div className="text-center p-4 border-bottom">
                      <div className="bg-light rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                        <FontAwesomeIcon icon={faUser} size="2x" className="text-primary" />
                      </div>
                      <h5 className="mb-1">Juan Pérez</h5>
                      <p className="text-muted small mb-0">Miembro desde Nov 2025</p>
                    </div>
                    
                    <Nav variant="pills" className="flex-column">
                      <Nav.Item>
                        <Nav.Link eventKey="profile" className="rounded-0 ps-4 py-3 border-bottom">
                          <FontAwesomeIcon icon={faUser} className="me-2" />
                          Perfil
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="orders" className="rounded-0 ps-4 py-3 border-bottom">
                          <FontAwesomeIcon icon={faShoppingBag} className="me-2" />
                          Mis Pedidos
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="wishlist" className="rounded-0 ps-4 py-3 border-bottom">
                          <FontAwesomeIcon icon={faHeart} className="me-2" />
                          Mis Favoritos
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="addresses" className="rounded-0 ps-4 py-3 border-bottom">
                          <FontAwesomeIcon icon={faAddressCard} className="me-2" />
                          Direcciones
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="password" className="rounded-0 ps-4 py-3 border-bottom">
                          <FontAwesomeIcon icon={faLock} className="me-2" />
                          Cambiar Contraseña
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link href="/logout" className="rounded-0 ps-4 py-3 text-danger">
                          <FontAwesomeIcon icon={faSignOutAlt} className="me-2" />
                          Cerrar Sesión
                        </Nav.Link>
                      </Nav.Item>
                    </Nav>
                  </Card.Body>
                </Card>
              </Col>
              
              <Col md={9}>
                <Tab.Content>
                  {/* Perfil */}
                  <Tab.Pane eventKey="profile">
                    <Card className="border-0 shadow-sm">
                      <Card.Body className="p-4">
                        <h4 className="mb-4">Información Personal</h4>
                        
                        <Form onSubmit={handleProfileSubmit}>
                          <Row>
                            <Col md={6} className="mb-3">
                              <Form.Group controlId="firstName">
                                <Form.Label>Nombre</Form.Label>
                                <Form.Control 
                                  type="text" 
                                  name="firstName"
                                  value={profileData.firstName}
                                  onChange={handleProfileChange}
                                  required
                                />
                              </Form.Group>
                            </Col>
                            
                            <Col md={6} className="mb-3">
                              <Form.Group controlId="lastName">
                                <Form.Label>Apellido</Form.Label>
                                <Form.Control 
                                  type="text" 
                                  name="lastName"
                                  value={profileData.lastName}
                                  onChange={handleProfileChange}
                                  required
                                />
                              </Form.Group>
                            </Col>
                            
                            <Col md={6} className="mb-3">
                              <Form.Group controlId="email">
                                <Form.Label>Email</Form.Label>
                                <Form.Control 
                                  type="email" 
                                  name="email"
                                  value={profileData.email}
                                  onChange={handleProfileChange}
                                  required
                                />
                              </Form.Group>
                            </Col>
                            
                            <Col md={6} className="mb-3">
                              <Form.Group controlId="phone">
                                <Form.Label>Teléfono</Form.Label>
                                <Form.Control 
                                  type="tel" 
                                  name="phone"
                                  value={profileData.phone}
                                  onChange={handleProfileChange}
                                />
                              </Form.Group>
                            </Col>
                            
                            <Col md={6} className="mb-3">
                              <Form.Group controlId="birthDate">
                                <Form.Label>Fecha de nacimiento</Form.Label>
                                <Form.Control 
                                  type="date" 
                                  name="birthDate"
                                  value={profileData.birthDate}
                                  onChange={handleProfileChange}
                                />
                              </Form.Group>
                            </Col>
                          </Row>
                          
                          <div className="d-grid mt-3">
                            <Button type="submit" variant="primary">
                              Actualizar información
                            </Button>
                          </div>
                        </Form>
                      </Card.Body>
                    </Card>
                  </Tab.Pane>
                  
                  {/* Mis Pedidos */}
                  <Tab.Pane eventKey="orders">
                    <Card className="border-0 shadow-sm">
                      <Card.Body className="p-4">
                        <h4 className="mb-4">Mis Pedidos</h4>
                        
                        {orders.length > 0 ? (
                          <div className="table-responsive">
                            <table className="table table-hover">
                              <thead className="table-light">
                                <tr>
                                  <th>Pedido</th>
                                  <th>Fecha</th>
                                  <th>Estado</th>
                                  <th>Total</th>
                                  <th>Acciones</th>
                                </tr>
                              </thead>
                              <tbody>
                                {orders.map((order) => (
                                  <tr key={order.id}>
                                    <td>{order.id}</td>
                                    <td>{new Date(order.date).toLocaleDateString('es-MX')}</td>
                                    <td>
                                      <span className={`badge ${
                                        order.status === 'Entregado' ? 'bg-success' : 
                                        order.status === 'En camino' ? 'bg-info' : 'bg-warning'
                                      }`}>
                                        {order.status}
                                      </span>
                                    </td>
                                    <td>{formatPrice(order.total)}</td>
                                    <td>
                                      <Button variant="outline-primary" size="sm" className="me-2">
                                        Detalles
                                      </Button>
                                      <Button variant="outline-secondary" size="sm">
                                        <FontAwesomeIcon icon={faTruck} className="me-1" />
                                        Seguimiento
                                      </Button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <div className="text-center p-4">
                            <p className="mb-0">No tienes pedidos aún.</p>
                          </div>
                        )}
                      </Card.Body>
                    </Card>
                  </Tab.Pane>
                  
                  {/* Mis Favoritos */}
                  <Tab.Pane eventKey="wishlist">
                    <Card className="border-0 shadow-sm">
                      <Card.Body className="p-4">
                        <h4 className="mb-4">Mis Favoritos</h4>
                        
                        {wishlist.length > 0 ? (
                          <div className="table-responsive">
                            <table className="table table-hover">
                              <thead className="table-light">
                                <tr>
                                  <th>Producto</th>
                                  <th>Precio</th>
                                  <th>Acciones</th>
                                </tr>
                              </thead>
                              <tbody>
                                {wishlist.map((item) => (
                                  <tr key={item.id}>
                                    <td>
                                      <div className="d-flex align-items-center">
                                        <img 
                                          src={item.image} 
                                          alt={item.name}
                                          style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                                          className="me-3 rounded"
                                        />
                                        <div>{item.name}</div>
                                      </div>
                                    </td>
                                    <td>{formatPrice(item.price)}</td>
                                    <td>
                                      <Button variant="primary" size="sm" className="me-2">
                                        Añadir al carrito
                                      </Button>
                                      <Button 
                                        variant="outline-danger" 
                                        size="sm"
                                        onClick={() => handleRemoveFromWishlist(item.id)}
                                      >
                                        Eliminar
                                      </Button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <div className="text-center p-4">
                            <p className="mb-0">No tienes productos favoritos aún.</p>
                          </div>
                        )}
                      </Card.Body>
                    </Card>
                  </Tab.Pane>
                  
                  {/* Direcciones */}
                  <Tab.Pane eventKey="addresses">
                    <Card className="border-0 shadow-sm">
                      <Card.Body className="p-4">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                          <h4 className="mb-0">Mis Direcciones</h4>
                          <Button variant="primary" size="sm">
                            Añadir nueva dirección
                          </Button>
                        </div>
                        
                        <Row>
                          {addresses.map((address) => (
                            <Col md={6} key={address.id} className="mb-4">
                              <Card className={`h-100 ${address.isDefault ? 'border-primary' : ''}`}>
                                <Card.Body>
                                  <div className="d-flex justify-content-between mb-3">
                                    <h5 className="mb-0">{address.name}</h5>
                                    {address.isDefault && (
                                      <span className="badge bg-primary">Predeterminada</span>
                                    )}
                                  </div>
                                  <address className="mb-0 text-muted">
                                    <p className="mb-1">{address.street}</p>
                                    <p className="mb-1">{address.colony}</p>
                                    <p className="mb-1">{address.city}, {address.state}, {address.postalCode}</p>
                                    <p className="mb-1">{address.country}</p>
                                    <p className="mb-0">Tel: {address.phone}</p>
                                  </address>
                                </Card.Body>
                                <Card.Footer className="bg-transparent border-top-0 d-flex justify-content-between">
                                  {!address.isDefault && (
                                    <Button 
                                      variant="outline-primary" 
                                      size="sm"
                                      onClick={() => handleSetDefaultAddress(address.id)}
                                    >
                                      Establecer como predeterminada
                                    </Button>
                                  )}
                                  {address.isDefault ? (
                                    <Button variant="link" className="p-0 text-muted">
                                      Editar
                                    </Button>
                                  ) : (
                                    <div>
                                      <Button variant="link" className="p-0 text-muted me-3">
                                        Editar
                                      </Button>
                                      <Button 
                                        variant="link" 
                                        className="p-0 text-danger"
                                        onClick={() => handleRemoveAddress(address.id)}
                                      >
                                        Eliminar
                                      </Button>
                                    </div>
                                  )}
                                </Card.Footer>
                              </Card>
                            </Col>
                          ))}
                        </Row>
                      </Card.Body>
                    </Card>
                  </Tab.Pane>
                  
                  {/* Cambiar Contraseña */}
                  <Tab.Pane eventKey="password">
                    <Card className="border-0 shadow-sm">
                      <Card.Body className="p-4">
                        <h4 className="mb-4">Cambiar Contraseña</h4>
                        
                        <Form>
                          <Form.Group className="mb-3" controlId="currentPassword">
                            <Form.Label>Contraseña actual</Form.Label>
                            <Form.Control type="password" required />
                          </Form.Group>
                          
                          <Form.Group className="mb-3" controlId="newPassword">
                            <Form.Label>Nueva contraseña</Form.Label>
                            <Form.Control type="password" required />
                            <Form.Text className="text-muted">
                              La contraseña debe tener al menos 8 caracteres, una letra mayúscula, una minúscula y un número.
                            </Form.Text>
                          </Form.Group>
                          
                          <Form.Group className="mb-4" controlId="confirmPassword">
                            <Form.Label>Confirmar nueva contraseña</Form.Label>
                            <Form.Control type="password" required />
                          </Form.Group>
                          
                          <div className="d-grid">
                            <Button type="submit" variant="primary">
                              Actualizar contraseña
                            </Button>
                          </div>
                        </Form>
                      </Card.Body>
                    </Card>
                  </Tab.Pane>
                </Tab.Content>
              </Col>
            </Row>
          </Tab.Container>
        </Row>
      </Container>
    </Layout>
  );
};

export default AccountPage;