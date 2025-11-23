import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const CategorySection = () => {
  const categories = [
    {
      name: 'Mujer',
      image: '/images/category-women.jpg',
      link: '/categoria/mujer'
    },
    {
      name: 'Hombre',
      image: '/images/category-men.jpg',
      link: '/categoria/hombre'
    },
    {
      name: 'Accesorios',
      image: '/images/category-accessories.jpg',
      link: '/categoria/accesorios'
    },
    {
      name: 'Ofertas',
      image: '/images/category-sale.jpg',
      link: '/ofertas'
    }
  ];

  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">Compra por Categoría</h2>
        
        <Row>
          {categories.map((category, index) => (
            <Col md={6} lg={3} key={index} className="mb-4">
              <Link 
                to={category.link} 
                className="text-decoration-none text-white"
              >
                <Card className="category-card border-0 shadow-sm h-100">
                  <div className="position-relative overflow-hidden" style={{ height: '250px' }}>
                    <Card.Img 
                      src={category.image} 
                      alt={category.name} 
                      className="img-fluid h-100 w-100"
                      style={{ objectFit: 'cover' }}
                    />
                    <div 
                      className="position-absolute top-0 start-0 w-100 h-100"
                      style={{ 
                        background: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.5))',
                        transition: 'all 0.3s'
                      }}
                    ></div>
                    <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
                      <h3 className="fw-bold">{category.name}</h3>
                    </div>
                  </div>
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default CategorySection;