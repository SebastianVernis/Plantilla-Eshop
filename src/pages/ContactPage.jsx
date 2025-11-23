import { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faPhone, faEnvelope, faClock } from '@fortawesome/free-solid-svg-icons';
import Layout from '../components/Layout';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [validated, setValidated] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const form = e.currentTarget;
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }
    
    // Aquí iría el código para enviar el formulario a un servidor
    console.log('Formulario enviado:', formData);
    
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setValidated(false);
    
    // Resetear el mensaje de éxito después de 5 segundos
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };
  
  const contactInfo = [
    {
      icon: faMapMarkerAlt,
      title: 'Dirección',
      details: ['Av. Principal #1234', 'Col. Centro', 'Ciudad de México, CP 06700']
    },
    {
      icon: faPhone,
      title: 'Teléfono',
      details: ['+52 55 1234 5678', '+52 55 8765 4321']
    },
    {
      icon: faEnvelope,
      title: 'Email',
      details: ['contacto@ropashop.com', 'soporte@ropashop.com']
    },
    {
      icon: faClock,
      title: 'Horario de atención',
      details: ['Lun-Vie: 9:00 AM - 8:00 PM', 'Sáb-Dom: 10:00 AM - 6:00 PM']
    }
  ];

  return (
    <Layout title="Contáctanos">
      <Container className="py-5">
        <h1 className="mb-4 text-center">Contáctanos</h1>
        <p className="text-center mb-5 text-muted">
          Estamos aquí para ayudarte. No dudes en ponerte en contacto con nosotros para cualquier pregunta o comentario.
        </p>
        
        <Row className="mb-5">
          {contactInfo.map((info, index) => (
            <Col md={6} lg={3} key={index} className="mb-4">
              <Card className="h-100 border-0 shadow-sm text-center py-4">
                <Card.Body>
                  <div className="mb-3">
                    <FontAwesomeIcon icon={info.icon} size="2x" className="text-primary" />
                  </div>
                  <Card.Title as="h5" className="mb-3">{info.title}</Card.Title>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="mb-1 text-muted">{detail}</p>
                  ))}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        
        <Row className="mb-5">
          <Col lg={6} className="mb-4 mb-lg-0">
            <h2 className="mb-4">Envíanos un mensaje</h2>
            
            {submitted && (
              <Alert variant="success" className="mb-4">
                <Alert.Heading>¡Mensaje enviado!</Alert.Heading>
                <p>
                  Gracias por contactarnos. Nos pondremos en contacto contigo lo antes posible.
                </p>
              </Alert>
            )}
            
            <Form noValidate validated={validated} onSubmit={handleSubmit}>
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Group controlId="name">
                    <Form.Label>Nombre</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                    />
                    <Form.Control.Feedback type="invalid">
                      Por favor ingresa tu nombre.
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                
                <Col md={6} className="mb-3">
                  <Form.Group controlId="email">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tucorreo@ejemplo.com"
                    />
                    <Form.Control.Feedback type="invalid">
                      Por favor ingresa un email válido.
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>
              
              <Form.Group className="mb-3" controlId="subject">
                <Form.Label>Asunto</Form.Label>
                <Form.Control
                  required
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Asunto de tu mensaje"
                />
                <Form.Control.Feedback type="invalid">
                  Por favor ingresa el asunto.
                </Form.Control.Feedback>
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="message">
                <Form.Label>Mensaje</Form.Label>
                <Form.Control
                  required
                  as="textarea"
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Escribe tu mensaje aquí"
                />
                <Form.Control.Feedback type="invalid">
                  Por favor escribe tu mensaje.
                </Form.Control.Feedback>
              </Form.Group>
              
              <div className="d-grid">
                <Button type="submit" variant="primary" size="lg">
                  Enviar mensaje
                </Button>
              </div>
            </Form>
          </Col>
          
          <Col lg={6}>
            <h2 className="mb-4">Nuestra ubicación</h2>
            <div className="ratio ratio-4x3 h-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3763.0973323850877!2d-99.14188632489406!3d19.41549384571651!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1fed72886c4db%3A0x1e2e7eb1beed84b9!2sZocalo%20Square!5e0!3m2!1sen!2sus!4v1700152252808!5m2!1sen!2sus"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de la tienda"
              ></iframe>
            </div>
          </Col>
        </Row>
        
        <div className="text-center mt-5 pt-4 border-top">
          <h3 className="mb-4">¿Prefieres contactarnos a través de redes sociales?</h3>
          <div className="d-flex justify-content-center gap-4">
            <Button variant="outline-primary" className="rounded-circle p-3">
              <i className="fab fa-facebook-f"></i>
            </Button>
            <Button variant="outline-info" className="rounded-circle p-3">
              <i className="fab fa-twitter"></i>
            </Button>
            <Button variant="outline-danger" className="rounded-circle p-3">
              <i className="fab fa-instagram"></i>
            </Button>
            <Button variant="outline-primary" className="rounded-circle p-3">
              <i className="fab fa-linkedin-in"></i>
            </Button>
          </div>
        </div>
      </Container>
    </Layout>
  );
};

export default ContactPage;