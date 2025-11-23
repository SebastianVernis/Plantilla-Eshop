import { Container, Row, Col, Card } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'María López',
      comment: 'La calidad de las prendas es excelente. Mi vestido llegó en perfectas condiciones y el tejido es de primera.',
      rating: 5,
    },
    {
      name: 'Juan Pérez',
      comment: 'Envío rápido y buen servicio al cliente. La camisa me quedó perfecta, volveré a comprar sin duda.',
      rating: 5,
    },
    {
      name: 'Ana Rodríguez',
      comment: 'Muy contenta con mi compra. La relación calidad-precio es inmejorable. Recomendaré la tienda a mis amigos.',
      rating: 4,
    },
  ];
  
  // Renderizar estrellas
  const renderStars = (rating) => {
    return Array(5).fill().map((_, i) => (
      <FontAwesomeIcon 
        key={i} 
        icon={faStar} 
        className={i < rating ? 'text-warning' : 'text-muted'}
      />
    ));
  };

  return (
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-5">Lo que dicen nuestros clientes</h2>
        
        <Row>
          {testimonials.map((testimonial, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Body className="p-4">
                  <div className="mb-3">
                    {renderStars(testimonial.rating)}
                  </div>
                  
                  <Card.Text className="text-muted mb-4">
                    "{testimonial.comment}"
                  </Card.Text>
                  
                  <footer className="blockquote-footer mt-auto">
                    {testimonial.name}
                  </footer>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;