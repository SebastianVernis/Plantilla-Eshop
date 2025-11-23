import { Container, Row, Col, Form, Button } from 'react-bootstrap';

const Newsletter = () => {
  return (
    <section className="py-5 bg-primary text-white">
      <Container>
        <Row className="align-items-center">
          <Col lg={7}>
            <h2 className="fw-bold mb-3">Suscríbete a nuestro boletín</h2>
            <p className="lead">Obtén un 10% de descuento en tu primera compra al suscribirte.</p>
          </Col>
          
          <Col lg={5} className="mt-4 mt-lg-0">
            <Form className="d-flex flex-column flex-sm-row gap-2">
              <Form.Control
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-grow-1"
                aria-label="Correo electrónico para suscripción"
              />
              <Button variant="secondary" type="submit">
                Suscribirse
              </Button>
            </Form>
            <p className="small mt-2 text-white-50">
              Nos preocupamos por tus datos. Lee nuestra{' '}
              <a href="/privacidad" className="text-white">Política de Privacidad</a>.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Newsletter;