import { useState } from 'react';
import { Navbar, Container, Nav, NavDropdown, Button, Form } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faSearch, faUser } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../context/CartContext';

const MainNavbar = () => {
  const { cartItemCount } = useCart();
  
  return (
    <Navbar expand="lg" className="bg-white shadow-sm mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand">
          Nombre<span>de Marca</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/">Inicio</Nav.Link>
            <NavDropdown title="Categorías" id="categories-dropdown">
              <NavDropdown.Item as={Link} to="/categoria/mujer">Mujer</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/categoria/hombre">Hombre</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/categoria/ninos">Niños</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/categoria/accesorios">Accesorios</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={NavLink} to="/ofertas">Ofertas</Nav.Link>
            <Nav.Link as={NavLink} to="/productos">Productos</Nav.Link>
          </Nav>
          
          <Form className="d-flex me-2">
            <div className="input-group">
              <Form.Control
                type="search"
                placeholder="Buscar productos..."
                aria-label="Buscar"
              />
              <Button variant="outline-secondary">
                <FontAwesomeIcon icon={faSearch} />
              </Button>
            </div>
          </Form>
          
          <Nav>
            <Nav.Link as={Link} to="/cuenta">
              <FontAwesomeIcon icon={faUser} />
            </Nav.Link>
            <Nav.Link as={Link} to="/carrito" className="position-relative">
              <FontAwesomeIcon icon={faShoppingCart} />
              {cartItemCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-secondary">
                  {cartItemCount}
                  <span className="visually-hidden">productos en el carrito</span>
                </span>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MainNavbar;