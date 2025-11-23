import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-light py-5 mt-auto">
      <Container>
        <Row className="mb-4">
          <Col md={3} className="mb-4 mb-md-0">
            <h5 className="mb-3">ROPA<span className="text-secondary">Shop</span></h5>
            <p className="text-muted small">
              Tu tienda en línea de ropa a la moda con los mejores precios y calidad garantizada.
            </p>
          </Col>
          
          <Col md={3} className="mb-4 mb-md-0">
            <h6 className="fw-bold mb-3">Enlaces Rápidos</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-decoration-none text-muted">Inicio</Link></li>
              <li className="mb-2"><Link to="/productos" className="text-decoration-none text-muted">Productos</Link></li>
              <li className="mb-2"><Link to="/ofertas" className="text-decoration-none text-muted">Ofertas</Link></li>
              <li className="mb-2"><Link to="/nuevos" className="text-decoration-none text-muted">Novedades</Link></li>
              <li className="mb-2"><Link to="/contacto" className="text-decoration-none text-muted">Contáctanos</Link></li>
            </ul>
          </Col>
          
          <Col md={3} className="mb-4 mb-md-0">
            <h6 className="fw-bold mb-3">Servicio al Cliente</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/ayuda/preguntas-frecuentes" className="text-decoration-none text-muted">Preguntas Frecuentes</Link></li>
              <li className="mb-2"><Link to="/ayuda/envios-y-entregas" className="text-decoration-none text-muted">Envíos y Entregas</Link></li>
              <li className="mb-2"><Link to="/ayuda/devoluciones" className="text-decoration-none text-muted">Devoluciones</Link></li>
              <li className="mb-2"><Link to="/ayuda/terminos" className="text-decoration-none text-muted">Términos y Condiciones</Link></li>
              <li className="mb-2"><Link to="/ayuda/privacidad" className="text-decoration-none text-muted">Política de Privacidad</Link></li>
            </ul>
          </Col>
          
          <Col md={3}>
            <h6 className="fw-bold mb-3">Suscríbete</h6>
            <p className="text-muted small mb-3">
              Recibe nuestras ofertas y novedades antes que nadie.
            </p>
            <Form>
              <Form.Group className="mb-2" controlId="newsletterEmail">
                <Form.Control 
                  type="email" 
                  placeholder="Tu correo electrónico" 
                  size="sm"
                />
              </Form.Group>
              <Button variant="primary" type="submit" className="w-100" size="sm">
                Suscribirse
              </Button>
            </Form>
          </Col>
        </Row>
        
        <Row className="pt-3 border-top">
          <Col className="text-center text-muted small">
            <p className="mb-0">
              © {new Date().getFullYear()} ROPAShop. Todos los derechos reservados.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;