import { Container, Row, Col, Card } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruck, faShieldAlt, faClock } from '@fortawesome/free-solid-svg-icons';

const FeatureCards = () => {
  const features = [
    {
      icon: faTruck,
      title: 'Envío Gratis',
      description: 'En compras mayores a $1,000'
    },
    {
      icon: faShieldAlt,
      title: 'Garantía de Calidad',
      description: 'Satisfacción garantizada'
    },
    {
      icon: faClock,
      title: 'Soporte 24/7',
      description: 'Atención al cliente siempre disponible'
    }
  ];
  
  return (
    <Container className="mb-5">
      <Row>
        {features.map((feature, index) => (
          <Col md={4} key={index} className="mb-4 mb-md-0">
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <FontAwesomeIcon 
                    icon={feature.icon} 
                    size="2x" 
                    className="text-primary" 
                  />
                </div>
                <Card.Title as="h5" className="mb-2">{feature.title}</Card.Title>
                <Card.Text className="text-muted">{feature.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default FeatureCards;