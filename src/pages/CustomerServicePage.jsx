import { useState } from 'react';
import { Container, Row, Col, Accordion, Card, Button, Form, InputGroup } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faQuestionCircle, faShippingFast, faExchangeAlt, 
  faShieldAlt, faCreditCard, faSearch
} from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const CustomerServicePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const faqs = [
    {
      category: 'Pedidos y Envíos',
      icon: faShippingFast,
      questions: [
        {
          question: '¿Cuánto tarda en llegar mi pedido?',
          answer: 'El tiempo de entrega varía según tu ubicación. Normalmente, los pedidos se entregan en un plazo de 3 a 5 días hábiles para zonas urbanas y de 5 a 7 días hábiles para zonas rurales. Una vez que realices tu compra, recibirás un correo electrónico con los detalles del envío y un número de seguimiento para que puedas rastrear tu paquete.'
        },
        {
          question: '¿Cómo puedo rastrear mi pedido?',
          answer: 'Puedes rastrear tu pedido iniciando sesión en tu cuenta y dirigiéndote a la sección "Mis Pedidos". Allí encontrarás todos tus pedidos con su respectivo número de seguimiento. También puedes hacer clic en "Rastrear pedido" para ver el estado actual de tu envío.'
        },
        {
          question: '¿Realizan envíos internacionales?',
          answer: 'Actualmente solo realizamos envíos dentro de México. Estamos trabajando para expandir nuestros servicios a otros países en el futuro.'
        },
        {
          question: '¿El envío es gratis?',
          answer: 'Ofrecemos envío gratuito en pedidos superiores a $1,000 MXN. Para pedidos por debajo de este monto, se aplica una tarifa de envío de $150 MXN.'
        }
      ]
    },
    {
      category: 'Devoluciones y Reembolsos',
      icon: faExchangeAlt,
      questions: [
        {
          question: '¿Cuál es la política de devoluciones?',
          answer: 'Aceptamos devoluciones dentro de los 30 días posteriores a la recepción del pedido. Los artículos deben estar en su estado original, sin usar y con todas las etiquetas y embalaje. Para iniciar una devolución, por favor dirígete a la sección "Mis Pedidos" en tu cuenta y selecciona el pedido que deseas devolver.'
        },
        {
          question: '¿Cómo funciona el proceso de reembolso?',
          answer: 'Una vez que recibamos y verifiquemos los artículos devueltos, procesaremos el reembolso. El reembolso se realizará al método de pago original utilizado para la compra. Ten en cuenta que puede tardar de 5 a 10 días hábiles en reflejarse en tu estado de cuenta, dependiendo de tu banco.'
        },
        {
          question: '¿Puedo cambiar un producto por otro tamaño o color?',
          answer: 'Sí, puedes solicitar un cambio de talla o color siempre que el artículo esté disponible en nuestro inventario. Para hacer esto, inicia el proceso de devolución y selecciona la opción "Cambio" en lugar de "Reembolso".'
        },
        {
          question: '¿Qué hago si recibo un producto dañado o defectuoso?',
          answer: 'Si recibes un producto dañado o defectuoso, por favor contáctanos dentro de las 48 horas posteriores a la recepción. Te pediremos fotografías del producto y el embalaje. Cubriremos los gastos de envío para la devolución y te enviaremos un reemplazo sin costo adicional o te ofreceremos un reembolso completo.'
        }
      ]
    },
    {
      category: 'Productos y Tallas',
      icon: faQuestionCircle,
      questions: [
        {
          question: '¿Cómo sé qué talla elegir?',
          answer: 'Ofrecemos una guía de tallas detallada para cada categoría de productos. Para acceder a ella, ve a la página del producto y haz clic en "Guía de tallas". Ahí encontrarás medidas específicas y recomendaciones para elegir la talla correcta. Si aún tienes dudas, no dudes en contactarnos.'
        },
        {
          question: '¿Los colores que se muestran en las fotografías son exactos?',
          answer: 'Nos esforzamos por mostrar los colores de los productos con la mayor precisión posible. Sin embargo, los colores pueden variar ligeramente debido a la configuración de tu pantalla. Si el color es un factor importante en tu decisión de compra, te recomendamos leer las descripciones detalladas del producto.'
        },
        {
          question: '¿De qué materiales están hechas sus prendas?',
          answer: 'Utilizamos una variedad de materiales de alta calidad para nuestras prendas. Puedes encontrar información específica sobre los materiales en la descripción de cada producto. Nos esforzamos por ofrecer opciones sostenibles y respetuosas con el medio ambiente siempre que sea posible.'
        },
        {
          question: '¿Tienen productos para niños?',
          answer: 'Sí, contamos con una sección dedicada a ropa y accesorios para niños. Puedes encontrar una amplia variedad de productos infantiles en nuestra categoría "Niños".'
        }
      ]
    },
    {
      category: 'Pagos y Seguridad',
      icon: faShieldAlt,
      questions: [
        {
          question: '¿Qué métodos de pago aceptan?',
          answer: 'Aceptamos tarjetas de crédito y débito (Visa, MasterCard, American Express), PayPal, transferencias bancarias y pago contra entrega en algunas zonas. Todos nuestros métodos de pago son seguros y están protegidos con la última tecnología de encriptación.'
        },
        {
          question: '¿Es seguro comprar en su tienda en línea?',
          answer: 'Absolutamente. Utilizamos tecnología de encriptación SSL para proteger todos tus datos personales y financieros. Además, no almacenamos información completa de tarjetas de crédito en nuestros servidores. Cumplimos con todos los estándares de seguridad y privacidad requeridos.'
        },
        {
          question: '¿Puedo cambiar mi método de pago después de realizar un pedido?',
          answer: 'Una vez que se ha confirmado el pedido, no es posible cambiar el método de pago. Si necesitas utilizar un método de pago diferente, tendrás que cancelar el pedido actual (si aún es posible) y realizar uno nuevo.'
        },
        {
          question: '¿Ofrecen opciones de pago a plazos?',
          answer: 'Sí, ofrecemos opciones de pago a plazos a través de nuestras alianzas con instituciones financieras para pedidos superiores a $2,000 MXN. Las opciones disponibles se mostrarán en el proceso de pago si tu pedido califica.'
        }
      ]
    },
    {
      category: 'Cuenta y Perfil',
      icon: faCreditCard,
      questions: [
        {
          question: '¿Necesito crear una cuenta para realizar una compra?',
          answer: 'No es obligatorio, pero te recomendamos crear una cuenta para una mejor experiencia. Con una cuenta, podrás hacer seguimiento de tus pedidos, guardar tus direcciones de envío, acceder a tu historial de compras y añadir productos a tu lista de deseos. También ofrecemos la opción de "Compra como invitado" si prefieres no crear una cuenta.'
        },
        {
          question: '¿Cómo puedo cambiar mi contraseña?',
          answer: 'Para cambiar tu contraseña, inicia sesión en tu cuenta y ve a la sección "Mi Cuenta". Allí encontrarás la opción "Cambiar Contraseña". Si has olvidado tu contraseña, puedes utilizar la opción "¿Olvidaste tu contraseña?" en la página de inicio de sesión.'
        },
        {
          question: '¿Cómo actualizo mi información personal?',
          answer: 'Puedes actualizar tu información personal iniciando sesión en tu cuenta y dirigiéndote a la sección "Mi Cuenta". Allí podrás editar tu nombre, dirección de correo electrónico, número de teléfono y direcciones de envío.'
        },
        {
          question: '¿Puedo tener más de una dirección de envío?',
          answer: 'Sí, puedes guardar múltiples direcciones de envío en tu cuenta. Esto te permite seleccionar fácilmente la dirección correcta al realizar un pedido, ya sea para ti o para enviar como regalo a alguien más.'
        }
      ]
    }
  ];
  
  // Filtrar FAQs según el término de búsqueda
  const filteredFaqs = searchTerm 
    ? faqs.map(category => ({
        ...category,
        questions: category.questions.filter(
          q => q.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
               q.answer.toLowerCase().includes(searchTerm.toLowerCase())
        )
      })).filter(category => category.questions.length > 0)
    : faqs;

  return (
    <Layout title="Servicio al Cliente">
      <Container className="py-5">
        <h1 className="text-center mb-2">Centro de Ayuda</h1>
        <p className="text-center text-muted mb-5">Encuentra respuestas a las preguntas más frecuentes sobre nuestros productos y servicios</p>
        
        {/* Buscador */}
        <div className="max-w-lg mx-auto mb-5">
          <InputGroup>
            <Form.Control
              placeholder="Buscar en preguntas frecuentes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="py-2"
            />
            <Button variant="primary">
              <FontAwesomeIcon icon={faSearch} />
            </Button>
          </InputGroup>
        </div>
        
        {/* Categorías de ayuda */}
        <Row className="mb-5">
          {faqs.map((category, index) => (
            <Col md={4} lg={{ span: 2, offset: index === 0 ? 1 : 0 }} className="mb-4" key={category.category}>
              <Card className="h-100 text-center border-0 shadow-sm">
                <Card.Body className="d-flex flex-column justify-content-center p-4">
                  <div className="mb-3">
                    <FontAwesomeIcon icon={category.icon} size="3x" className="text-primary" />
                  </div>
                  <Card.Title as="h5">{category.category}</Card.Title>
                  <Card.Text className="small text-muted">
                    {category.questions.length} artículos
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        
        {/* FAQs */}
        <div className="mb-5">
          <h2 className="mb-4">Preguntas Frecuentes</h2>
          
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((category, index) => (
              <div key={category.category} className="mb-4">
                {category.questions.length > 0 && (
                  <>
                    <h3 className="h5 mb-3 d-flex align-items-center">
                      <FontAwesomeIcon icon={category.icon} className="text-primary me-2" />
                      {category.category}
                    </h3>
                    
                    <Accordion defaultActiveKey={index === 0 ? "0" : null} className="mb-4">
                      {category.questions.map((faq, faqIndex) => (
                        <Accordion.Item eventKey={faqIndex.toString()} key={faqIndex}>
                          <Accordion.Header>
                            {faq.question}
                          </Accordion.Header>
                          <Accordion.Body>
                            <p className="mb-0">{faq.answer}</p>
                          </Accordion.Body>
                        </Accordion.Item>
                      ))}
                    </Accordion>
                  </>
                )}
              </div>
            ))
          ) : (
            <div className="text-center p-5 bg-light rounded">
              <p className="mb-2">No se encontraron resultados para "{searchTerm}"</p>
              <Button variant="link" onClick={() => setSearchTerm('')}>
                Borrar búsqueda
              </Button>
            </div>
          )}
        </div>
        
        {/* Contacto */}
        <div className="text-center bg-light rounded p-5 mt-5">
          <h2 className="mb-3">¿No encontraste lo que buscabas?</h2>
          <p className="mb-4">
            Nuestro equipo de atención al cliente está disponible para ayudarte con cualquier consulta.
          </p>
          <div className="d-flex flex-column flex-md-row justify-content-center gap-3">
            <Link to="/contacto" className="btn btn-primary">
              Contáctanos
            </Link>
            <a href="tel:+525512345678" className="btn btn-outline-secondary">
              Llámanos: (55) 1234-5678
            </a>
          </div>
        </div>
      </Container>
    </Layout>
  );
};

export default CustomerServicePage;