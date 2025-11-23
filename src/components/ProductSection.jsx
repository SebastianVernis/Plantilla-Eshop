import { useState } from 'react';
import { Container, Row, Col, Nav, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { getFeaturedProducts, getNewProducts, getDiscountedProducts } from '../data/products';

const ProductSection = () => {
  const [activeCategory, setActiveCategory] = useState('destacados');
  
  // Obtener productos según la categoría activa
  const getProductsByActiveCategory = () => {
    switch(activeCategory) {
      case 'destacados':
        return getFeaturedProducts();
      case 'nuevos':
        return getNewProducts();
      case 'ofertas':
        return getDiscountedProducts();
      default:
        return getFeaturedProducts();
    }
  };
  
  const products = getProductsByActiveCategory();
  
  const categoryTabs = [
    { id: 'destacados', label: 'Destacados' },
    { id: 'nuevos', label: 'Nuevos' },
    { id: 'ofertas', label: 'Ofertas' },
  ];

  return (
    <section className="py-5">
      <Container>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
          <h2 className="mb-3 mb-md-0">Productos</h2>
          
          <Nav variant="tabs">
            {categoryTabs.map(tab => (
              <Nav.Item key={tab.id}>
                <Nav.Link 
                  active={activeCategory === tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={activeCategory === tab.id ? 'text-primary' : ''}
                >
                  {tab.label}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
        </div>
        
        <Row>
          {products.map(product => (
            <Col sm={6} md={4} lg={3} key={product.id} className="mb-4">
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
        
        <div className="text-center mt-4">
          <Button 
            as={Link} 
            to="/productos" 
            variant="primary"
          >
            Ver todos los productos
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default ProductSection;