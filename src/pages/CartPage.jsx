import { useState } from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Badge, Alert, Form, InputGroup } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faShoppingCart, faTruck, faLock, faCreditCard } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  
  const isEmpty = cart.length === 0;
  
  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(id, newQuantity);
  };
  
  const handleRemoveItem = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto del carrito?')) {
      removeFromCart(id);
    }
  };
  
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    // Simulación de cupón
    if (couponCode.toUpperCase() === 'DESCUENTO20') {
      setCouponApplied(true);
      setCouponDiscount(0.2); // 20% de descuento
      alert('¡Cupón aplicado correctamente!');
    } else {
      alert('Cupón no válido');
    }
  };
  
  // Cálculos de totales
  const subtotal = getCartTotal();
  const shipping = subtotal > 1000 ? 0 : 150;
  const discount = couponApplied ? subtotal * couponDiscount : 0;
  const total = subtotal + shipping - discount;
  
  // Formatear precios
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  return (
    <Layout title="Carrito de Compras">
      <Container className="py-5">
        <h1 className="mb-4">Carrito de Compras</h1>
        
        {isEmpty ? (
          <Alert variant="light" className="text-center py-5">
            <FontAwesomeIcon icon={faShoppingCart} size="4x" className="text-muted mb-4" />
            <h4>Tu carrito está vacío</h4>
            <p className="text-muted mb-4">
              Parece que aún no has añadido ningún producto a tu carrito.
            </p>
            <Link to="/" className="btn btn-primary px-4">
              Continuar comprando
            </Link>
          </Alert>
        ) : (
          <Row>
            {/* Lista de productos */}
            <Col lg={8} className="mb-4 mb-lg-0">
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <ListGroup variant="flush">
                    {cart.map(item => (
                      <ListGroup.Item key={item.id} className="py-3 border-bottom">
                        <Row className="align-items-center">
                          {/* Imagen */}
                          <Col xs={12} sm={3} className="mb-2 mb-sm-0">
                            <Link to={`/producto/${item.id}`}>
                              <img 
                                src={item.image} 
                                alt={item.name} 
                                className="img-fluid rounded"
                              />
                            </Link>
                          </Col>
                          
                          {/* Detalles */}
                          <Col xs={12} sm={9}>
                            <div className="d-flex justify-content-between align-items-start mb-2">
                              <Link 
                                to={`/producto/${item.id}`}
                                className="text-decoration-none"
                              >
                                <h5>{item.name}</h5>
                              </Link>
                              <Button 
                                variant="link" 
                                className="text-danger p-0"
                                onClick={() => handleRemoveItem(item.id)}
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </Button>
                            </div>
                            
                            {/* Atributos seleccionados */}
                            <div className="small mb-3">
                              {item.selectedColor && (
                                <div className="mb-1 d-flex align-items-center">
                                  <span className="me-2">Color:</span>
                                  <div 
                                    className="rounded-circle border" 
                                    style={{
                                      backgroundColor: item.selectedColor,
                                      width: '15px',
                                      height: '15px'
                                    }}
                                  />
                                </div>
                              )}
                              
                              {item.selectedSize && (
                                <div>
                                  <span>Talla: {item.selectedSize}</span>
                                </div>
                              )}
                            </div>
                            
                            {/* Precio y cantidad */}
                            <div className="d-flex justify-content-between align-items-center">
                              <div className="d-flex align-items-center">
                                <Button 
                                  variant="outline-secondary" 
                                  size="sm"
                                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                >
                                  -
                                </Button>
                                <span className="mx-2">{item.quantity}</span>
                                <Button 
                                  variant="outline-secondary" 
                                  size="sm"
                                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                >
                                  +
                                </Button>
                              </div>
                              
                              <div className="text-end">
                                <h6 className="mb-0 fw-bold">
                                  {formatPrice(item.price * item.quantity)}
                                </h6>
                                {item.quantity > 1 && (
                                  <small className="text-muted">
                                    {formatPrice(item.price)} c/u
                                  </small>
                                )}
                              </div>
                            </div>
                          </Col>
                        </Row>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                  
                  <div className="d-flex justify-content-between mt-3">
                    <Link to="/" className="text-decoration-none">
                      <FontAwesomeIcon icon={faShoppingCart} className="me-2" />
                      Seguir comprando
                    </Link>
                    
                    <Button 
                      variant="link" 
                      className="text-danger p-0"
                      onClick={() => {
                        if (window.confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
                          clearCart();
                        }
                      }}
                    >
                      Vaciar carrito
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            
            {/* Resumen del pedido */}
            <Col lg={4}>
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <h5 className="mb-4">Resumen del pedido</h5>
                  
                  {/* Cupón */}
                  <div className="mb-4">
                    <Form onSubmit={handleApplyCoupon}>
                      <Form.Label>Código promocional</Form.Label>
                      <InputGroup>
                        <Form.Control 
                          type="text" 
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="Ingresa tu código"
                          disabled={couponApplied}
                          className="me-2"
                        />
                        <Button 
                          variant="outline-secondary"
                          type="submit"
                          disabled={couponApplied}
                        >
                          Aplicar
                        </Button>
                      </InputGroup>
                      {couponApplied && (
                        <div className="mt-2">
                          <Badge bg="success">Cupón aplicado: {couponDiscount * 100}% de descuento</Badge>
                        </div>
                      )}
                    </Form>
                  </div>
                  
                  {/* Costos */}
                  <div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    
                    {couponApplied && (
                      <div className="d-flex justify-content-between mb-2 text-success">
                        <span>Descuento</span>
                        <span>- {formatPrice(discount)}</span>
                      </div>
                    )}
                    
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Envío</span>
                      <span>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
                    </div>
                    
                    {shipping === 0 && (
                      <div className="mb-3 small text-success">
                        <FontAwesomeIcon icon={faTruck} className="me-1" />
                        ¡Has calificado para envío gratuito!
                      </div>
                    )}
                    
                    <hr />
                    
                    <div className="d-flex justify-content-between mb-4">
                      <strong>Total</strong>
                      <h5>{formatPrice(total)}</h5>
                    </div>
                  </div>
                  
                  {/* Botones */}
                  <div className="d-grid gap-2">
                    <Link to="/checkout" className="btn btn-primary">
                      <FontAwesomeIcon icon={faLock} className="me-2" />
                      Proceder al pago
                    </Link>
                  </div>
                  
                  {/* Información adicional */}
                  <div className="mt-4 text-center">
                    <p className="text-muted small mb-2">Aceptamos</p>
                    <div className="mb-3">
                      <FontAwesomeIcon icon={faCreditCard} className="me-2 text-muted" />
                      <FontAwesomeIcon icon={faCreditCard} className="me-2 text-muted" />
                      <FontAwesomeIcon icon={faCreditCard} className="me-2 text-muted" />
                      <FontAwesomeIcon icon={faCreditCard} className="text-muted" />
                    </div>
                    <p className="small text-muted">
                      <FontAwesomeIcon icon={faLock} className="me-1" />
                      Pago 100% seguro
                    </p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </Layout>
  );
};

export default CartPage;