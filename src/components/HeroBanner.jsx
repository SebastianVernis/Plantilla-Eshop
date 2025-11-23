import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HeroBanner = () => {
  return (
    <div 
      className="bg-dark text-white py-5 mb-5"
      style={{
        background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(/images/hero-banner.jpg) center/cover no-repeat',
        height: '500px',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <Container>
        <Row className="justify-content-start">
          <Col md={7} lg={6}>
            <h1 className="display-4 fw-bold mb-4">Nueva Colección 2025</h1>
            <p className="lead mb-4">
              Descubre las últimas tendencias de moda para esta temporada. 
              Prendas exclusivas con la mejor calidad y diseños únicos.
            </p>
            <div className="d-flex gap-3">
              <Button 
                as={Link}
                to="/categoria/mujer" 
                variant="primary" 
                size="lg"
              >
                Mujer
              </Button>
              <Button 
                as={Link}
                to="/categoria/hombre" 
                variant="secondary" 
                size="lg"
              >
                Hombre
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HeroBanner;