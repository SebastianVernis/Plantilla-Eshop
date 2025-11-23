import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Badge, Button, Form, Tabs, Tab, Alert } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faHeart, faTruck, faUndo, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { getProductById, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  
  const { addToCart } = useCart();
  
  const product = getProductById(Number(id));
  const relatedProducts = getRelatedProducts(Number(id), 4);
  
  if (!product) {
    return (
      <Layout title="Producto no encontrado">
        <Container className="py-5 text-center">
          <Alert variant="warning">
            <h2 className="mb-3">Producto no encontrado</h2>
            <p>Lo sentimos, el producto que buscas no existe o ha sido eliminado.</p>
            <Button 
              variant="primary"
              onClick={() => navigate('/')}
              className="mt-3"
            >
              Volver a la tienda
            </Button>
          </Alert>
        </Container>
      </Layout>
    );
  }
  
  // Formatear precio
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };
  
  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Por favor selecciona una talla');
      return;
    }
    
    if (product.colors && product.colors.length > 0 && !selectedColor) {
      alert('Por favor selecciona un color');
      return;
    }
    
    const productToAdd = {
      ...product,
      selectedSize,
      selectedColor,
    };
    
    addToCart(productToAdd, quantity);
    alert('¡Producto añadido al carrito!');
  };

  return (
    <Layout title={product.name}>
      <Container className="py-5">
        {/* Migas de pan */}
        <nav className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none">Inicio</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={`/categoria/${product.category}`} className="text-decoration-none text-capitalize">
                {product.category}
              </Link>
            </li>
            <li className="breadcrumb-item active">{product.name}</li>
          </ol>
        </nav>
        
        <Row>
          {/* Imágenes del producto */}
          <Col lg={6} className="mb-4 mb-lg-0">
            <Row>
              <Col md={2} className="d-none d-md-block">
                {product.images && product.images.length > 0 && (
                  <div className="d-flex flex-column gap-3">
                    {product.images.map((image, idx) => (
                      <div 
                        key={idx} 
                        role="button"
                        onClick={() => setSelectedImage(idx)}
                        className={`border rounded overflow-hidden ${idx === selectedImage ? 'border-primary' : ''}`}
                      >
                        <img 
                          src={image} 
                          alt={`${product.name} - vista ${idx + 1}`}
                          className="img-fluid"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </Col>
              
              <Col md={10}>
                <div className="position-relative mb-3">
                  <img 
                    src={product.images ? product.images[selectedImage] : product.image} 
                    alt={product.name}
                    className="img-fluid rounded"
                  />
                  
                  {/* Badges */}
                  <div className="position-absolute top-0 start-0 p-2">
                    {product.isNew && (
                      <Badge bg="primary" className="me-2">Nuevo</Badge>
                    )}
                    {product.discount > 0 && (
                      <Badge bg="danger">{product.discount}% OFF</Badge>
                    )}
                  </div>
                </div>
                
                {/* Vista de miniaturas para móviles */}
                <Row className="d-md-none">
                  {product.images && product.images.map((image, idx) => (
                    <Col xs={3} key={idx} className="mb-2">
                      <div 
                        onClick={() => setSelectedImage(idx)}
                        className={`border rounded overflow-hidden ${idx === selectedImage ? 'border-primary' : ''}`}
                      >
                        <img 
                          src={image} 
                          alt={`${product.name} - vista ${idx + 1}`}
                          className="img-fluid"
                        />
                      </div>
                    </Col>
                  ))}
                </Row>
              </Col>
            </Row>
          </Col>
          
          {/* Información del producto */}
          <Col lg={6}>
            <h1 className="mb-2">{product.name}</h1>
            
            {/* Rating y reviews */}
            <div className="d-flex align-items-center mb-3">
              <div className="me-2">
                {Array(5).fill().map((_, i) => (
                  <FontAwesomeIcon 
                    key={i} 
                    icon={faStar} 
                    className={i < Math.floor(product.rating) ? 'text-warning' : 'text-muted'}
                  />
                ))}
              </div>
              <span className="text-muted">({product.reviews} reseñas)</span>
            </div>
            
            {/* Precio */}
            <div className="mb-4">
              <div className="d-flex align-items-center">
                {product.originalPrice && (
                  <span className="price-original me-2">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="price-current">
                  {formatPrice(product.price)}
                </span>
                {product.discount > 0 && (
                  <Badge bg="danger" className="ms-3">
                    Ahorra {product.discount}%
                  </Badge>
                )}
              </div>
              <p className="small text-muted mt-1">
                Impuestos incluidos. Envío calculado al finalizar la compra.
              </p>
            </div>
            
            {/* Descripción breve */}
            <p className="mb-4">{product.description}</p>
            
            {/* Selector de color */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-4">
                <Form.Label>Color</Form.Label>
                <div className="d-flex gap-2">
                  {product.colors.map((color, index) => (
                    <Button
                      key={index}
                      variant={selectedColor === color ? 'light' : 'outline-light'}
                      className={`rounded-circle p-0 ${selectedColor === color ? 'border border-primary' : 'border'}`}
                      style={{ 
                        backgroundColor: color, 
                        width: '35px', 
                        height: '35px'
                      }}
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                </div>
                {selectedColor && (
                  <div className="mt-1 small">
                    Color seleccionado: <span className="fw-bold">{selectedColor}</span>
                  </div>
                )}
              </div>
            )}
            
            {/* Selector de talla */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <Form.Label className="mb-0">Talla</Form.Label>
                  <a href="#" className="small text-decoration-none">Guía de tallas</a>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {product.sizes.map((size, index) => (
                    <Button
                      key={index}
                      variant={selectedSize === size ? 'primary' : 'outline-secondary'}
                      onClick={() => setSelectedSize(size)}
                      className="px-3"
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Selector de cantidad */}
            <div className="mb-4">
              <Form.Label>Cantidad</Form.Label>
              <div className="d-flex align-items-center">
                <Button 
                  variant="outline-secondary"
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                  className="px-3"
                >
                  -
                </Button>
                <div className="mx-3 fw-bold">{quantity}</div>
                <Button 
                  variant="outline-secondary"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3"
                >
                  +
                </Button>
              </div>
            </div>
            
            {/* Botones de acción */}
            <div className="d-grid gap-2 mb-4">
              <Button 
                variant="primary" 
                size="lg"
                onClick={handleAddToCart}
              >
                <FontAwesomeIcon icon={faShoppingCart} className="me-2" />
                Añadir al carrito
              </Button>
              
              <Button 
                variant="outline-secondary" 
                size="lg"
              >
                <FontAwesomeIcon icon={faHeart} className="me-2" />
                Añadir a favoritos
              </Button>
            </div>
            
            {/* Información de envío y devolución */}
            <Card className="border-0 bg-light mb-4">
              <Card.Body>
                <Row>
                  <Col sm={6} className="mb-3 mb-sm-0">
                    <div className="d-flex">
                      <FontAwesomeIcon icon={faTruck} className="text-primary mt-1 me-2" />
                      <div>
                        <h6 className="mb-1">Envío gratuito</h6>
                        <p className="small text-muted mb-0">En compras mayores a $1,000</p>
                      </div>
                    </div>
                  </Col>
                  
                  <Col sm={6}>
                    <div className="d-flex">
                      <FontAwesomeIcon icon={faUndo} className="text-primary mt-1 me-2" />
                      <div>
                        <h6 className="mb-1">Devolución sencilla</h6>
                        <p className="small text-muted mb-0">30 días para devolver</p>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        
        {/* Tabs de información */}
        <div className="my-5">
          <Tabs
            defaultActiveKey="descripcion"
            className="mb-4"
          >
            <Tab eventKey="descripcion" title="Descripción">
              <Card.Body>
                <p>{product.description}</p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla euismod, 
                  nisl vitae aliquam ultricies, nunc nisl ultricies nunc, vitae aliquam
                  nisl nisl vitae nisl. Nulla euismod, nisl vitae aliquam ultricies.
                </p>
              </Card.Body>
            </Tab>
            
            <Tab eventKey="detalles" title="Detalles">
              <Card.Body>
                <ul className="list-unstyled">
                  <li className="mb-2">- Material de alta calidad</li>
                  <li className="mb-2">- Diseño exclusivo</li>
                  <li className="mb-2">- Fabricado con estándares éticos</li>
                  <li className="mb-2">- Instrucciones de lavado: lavar a máquina en ciclo suave</li>
                  <li className="mb-2">- No usar blanqueador</li>
                  <li className="mb-2">- Planchar a temperatura media</li>
                </ul>
              </Card.Body>
            </Tab>
            
            <Tab eventKey="resenas" title={`Reseñas (${product.reviews})`}>
              <Card.Body>
                <div className="mb-4">
                  <div className="d-flex align-items-center mb-3">
                    <div className="me-3">
                      <h4 className="mb-0">{product.rating}</h4>
                      <p className="text-muted mb-0">de 5</p>
                    </div>
                    
                    <div>
                      <div>
                        {Array(5).fill().map((_, i) => (
                          <FontAwesomeIcon 
                            key={i} 
                            icon={faStar} 
                            size="lg"
                            className={i < Math.floor(product.rating) ? 'text-warning' : 'text-muted'}
                          />
                        ))}
                      </div>
                      <p className="text-muted mb-0">{product.reviews} reseñas de clientes</p>
                    </div>
                  </div>
                </div>
                
                <hr />
                
                {/* Reseñas de ejemplo */}
                {[
                  {
                    name: 'Ana García',
                    date: '10 octubre, 2025',
                    rating: 5,
                    comment: 'Excelente calidad, el material es muy bueno y la talla es exacta. Muy contenta con mi compra.'
                  },
                  {
                    name: 'Pedro Martínez',
                    date: '3 octubre, 2025',
                    rating: 4,
                    comment: 'Buen producto, llegó en tiempo y forma. La calidad es buena aunque el color es ligeramente diferente al de la foto.'
                  },
                  {
                    name: 'Laura Sánchez',
                    date: '28 septiembre, 2025',
                    rating: 5,
                    comment: 'Me encanta, super cómodo y el diseño es precioso. Definitivamente compraré más productos de esta tienda.'
                  },
                ].map((review, idx) => (
                  <div key={idx} className="mb-4 pb-4 border-bottom">
                    <div className="d-flex justify-content-between mb-2">
                      <h6 className="mb-0">{review.name}</h6>
                      <span className="text-muted small">{review.date}</span>
                    </div>
                    
                    <div className="mb-2">
                      {Array(5).fill().map((_, i) => (
                        <FontAwesomeIcon 
                          key={i} 
                          icon={faStar} 
                          className={i < review.rating ? 'text-warning' : 'text-muted'}
                          size="xs"
                        />
                      ))}
                    </div>
                    
                    <p className="text-muted small mb-0">{review.comment}</p>
                  </div>
                ))}
                
                <div className="text-center">
                  <Button variant="outline-primary">Ver todas las reseñas</Button>
                </div>
              </Card.Body>
            </Tab>
          </Tabs>
        </div>
        
        {/* Productos relacionados */}
        {relatedProducts.length > 0 && (
          <section className="my-5">
            <h3 className="mb-4">También te puede interesar</h3>
            <Row>
              {relatedProducts.map(product => (
                <Col sm={6} md={4} lg={3} key={product.id} className="mb-4">
                  <ProductCard product={product} />
                </Col>
              ))}
            </Row>
          </section>
        )}
      </Container>
    </Layout>
  );
};

export default ProductDetailsPage;