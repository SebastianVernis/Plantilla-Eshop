import { Card, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faHeart, faStar } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  
  // Formatear precio
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    alert('¡Producto añadido al carrito!');
  };

  return (
    <Card className="h-100 product-card">
      <div className="position-relative">
        <Link to={`/producto/${product.id}`}>
          <Card.Img 
            variant="top" 
            src={product.image} 
            alt={product.name}
            className="product-image"
            style={{ height: '280px', objectFit: 'cover' }}
          />
        </Link>
        
        {/* Badges */}
        <div className="position-absolute top-0 start-0 p-2">
          {product.isNew && (
            <Badge bg="primary" className="me-1">Nuevo</Badge>
          )}
        </div>
        
        <div className="position-absolute top-0 end-0 p-2">
          {product.discount > 0 && (
            <Badge bg="danger">{product.discount}% OFF</Badge>
          )}
        </div>
        
        {/* Botones flotantes */}
        <div className="position-absolute bottom-0 end-0 p-2 d-flex">
          <Button 
            variant="light" 
            size="sm" 
            className="rounded-circle me-1 shadow-sm" 
            onClick={handleAddToCart}
            style={{ width: '32px', height: '32px' }}
          >
            <FontAwesomeIcon icon={faShoppingCart} size="sm" />
          </Button>
          <Button 
            variant="light" 
            size="sm" 
            className="rounded-circle shadow-sm"
            style={{ width: '32px', height: '32px' }}
          >
            <FontAwesomeIcon icon={faHeart} size="sm" />
          </Button>
        </div>
      </div>
      
      <Card.Body>
        <Link 
          to={`/producto/${product.id}`}
          className="text-decoration-none"
        >
          <Card.Title as="h6" className="mb-1 text-truncate">{product.name}</Card.Title>
        </Link>
        
        <div className="mb-2 d-flex justify-content-between align-items-center">
          <div>
            {product.originalPrice && (
              <span className="price-original me-2">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="price-current">
              {formatPrice(product.price)}
            </span>
          </div>
          
          {product.rating && (
            <div className="d-flex align-items-center small">
              <FontAwesomeIcon icon={faStar} className="text-warning me-1" size="xs" />
              <span>{product.rating}</span>
            </div>
          )}
        </div>
        
        {/* Colores disponibles */}
        {product.colors && product.colors.length > 0 && (
          <div className="d-flex mt-2">
            {product.colors.map((color, index) => (
              <div 
                key={index}
                className="rounded-circle border me-1"
                style={{ 
                  backgroundColor: color, 
                  width: '12px', 
                  height: '12px'
                }}
              />
            ))}
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default ProductCard;