import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, Badge } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faSortAmountDown, faThList, faThLarge } from '@fortawesome/free-solid-svg-icons';
import { useParams, useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const ProductListPage = () => {
  const { category } = useParams();
  const location = useLocation();
  
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [view, setView] = useState('grid'); // 'grid' o 'list'
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    priceRange: '',
    sortOrder: 'newest',
    searchQuery: '',
  });
  
  // Detectar página especial (ofertas, nuevos, etc.)
  useEffect(() => {
    if (category) {
      setFilters(prev => ({
        ...prev,
        category: category
      }));
    } else if (location.pathname === '/ofertas') {
      // Filtrar productos con descuento
      setFilters(prev => ({
        ...prev,
        category: '',
        sortOrder: 'discount'
      }));
    } else if (location.pathname === '/nuevos') {
      // Filtrar productos nuevos
      setFilters(prev => ({
        ...prev,
        category: '',
      }));
      
      // Filtrar productos marcados como nuevos
      setFilteredProducts(products.filter(product => product.isNew));
      return;
    }
  }, [category, location.pathname]);
  
  // Categorías únicas
  const categories = [...new Set(products.map(product => product.category))];
  
  // Rangos de precio
  const priceRanges = [
    { value: '', label: 'Todos los precios' },
    { value: '0-500', label: 'Menos de $500' },
    { value: '500-1000', label: '$500 - $1,000' },
    { value: '1000-1500', label: '$1,000 - $1,500' },
    { value: '1500+', label: 'Más de $1,500' },
  ];
  
  // Opciones de ordenamiento
  const sortOptions = [
    { value: 'newest', label: 'Más recientes' },
    { value: 'price-low', label: 'Precio: menor a mayor' },
    { value: 'price-high', label: 'Precio: mayor a menor' },
    { value: 'name-asc', label: 'Nombre: A-Z' },
    { value: 'name-desc', label: 'Nombre: Z-A' },
    { value: 'discount', label: 'Mayor descuento' },
  ];
  
  // Aplicar filtros
  useEffect(() => {
    // Si estamos en la página de nuevos, ya se aplicó el filtro en el useEffect anterior
    if (location.pathname === '/nuevos') {
      return;
    }
    
    let result = [...products];
    
    // Filtrar por categoría
    if (filters.category) {
      result = result.filter(product => product.category === filters.category);
    }
    
    // En la página de ofertas, mostrar solo productos con descuento
    if (location.pathname === '/ofertas') {
      result = result.filter(product => product.discount > 0);
    }
    
    // Filtrar por rango de precio
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-');
      
      if (max) {
        result = result.filter(product => 
          product.price >= Number(min) && product.price <= Number(max)
        );
      } else {
        // Para el caso "1500+"
        result = result.filter(product => product.price >= Number(min));
      }
    }
    
    // Buscar por nombre/descripción
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(product => 
        product.name.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query)
      );
    }
    
    // Ordenar resultados
    switch (filters.sortOrder) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'discount':
        result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      default: // newest (default)
        result.sort((a, b) => b.id - a.id);
    }
    
    setFilteredProducts(result);
  }, [filters, location.pathname]);
  
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };
  
  const resetFilters = () => {
    setFilters({
      category: '',
      priceRange: '',
      sortOrder: 'newest',
      searchQuery: '',
    });
  };

  return (
    <Layout title="Productos">
      <Container className="py-5">
        <h1 className="mb-4">Productos</h1>
        
        {/* Barra de búsqueda y filtros superiores */}
        <div className="mb-4">
          <Row className="g-3">
            <Col md={6} lg={4}>
              <Form.Control 
                type="search"
                placeholder="Buscar productos..."
                value={filters.searchQuery}
                onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              />
            </Col>
            
            <Col md={6} lg={4} className="ms-auto d-flex">
              <Form.Select 
                aria-label="Ordenar por"
                value={filters.sortOrder}
                onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
                className="me-2"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Form.Select>
              
              <div className="btn-group">
                <Button 
                  variant={view === 'grid' ? 'primary' : 'outline-secondary'}
                  onClick={() => setView('grid')}
                >
                  <FontAwesomeIcon icon={faThLarge} />
                </Button>
                <Button 
                  variant={view === 'list' ? 'primary' : 'outline-secondary'}
                  onClick={() => setView('list')}
                >
                  <FontAwesomeIcon icon={faThList} />
                </Button>
              </div>
              
              <Button 
                variant="outline-secondary" 
                className="d-lg-none ms-2"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FontAwesomeIcon icon={faFilter} className="me-1" />
                Filtros
              </Button>
            </Col>
          </Row>
        </div>
        
        {/* Contenido principal */}
        <Row>
          {/* Filtros laterales */}
          <Col lg={3} className={`mb-4 ${showFilters ? 'd-block' : 'd-none d-lg-block'}`}>
            <Card>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0">Filtros</h5>
                  <Button 
                    variant="link" 
                    className="p-0" 
                    onClick={resetFilters}
                  >
                    Limpiar
                  </Button>
                </div>
                
                {/* Categorías */}
                <div className="mb-4">
                  <h6 className="mb-2">Categorías</h6>
                  <Form>
                    <Form.Check 
                      type="radio"
                      id="category-all"
                      label="Todas las categorías"
                      name="category"
                      checked={filters.category === ''}
                      onChange={() => handleFilterChange('category', '')}
                      className="mb-2"
                    />
                    
                    {categories.map(category => (
                      <Form.Check 
                        key={category}
                        type="radio"
                        id={`category-${category}`}
                        label={category.charAt(0).toUpperCase() + category.slice(1)}
                        name="category"
                        checked={filters.category === category}
                        onChange={() => handleFilterChange('category', category)}
                        className="mb-2 text-capitalize"
                      />
                    ))}
                  </Form>
                </div>
                
                {/* Rango de precio */}
                <div className="mb-4">
                  <h6 className="mb-2">Precio</h6>
                  <Form>
                    {priceRanges.map(range => (
                      <Form.Check 
                        key={range.value}
                        type="radio"
                        id={`price-${range.value || 'all'}`}
                        label={range.label}
                        name="priceRange"
                        checked={filters.priceRange === range.value}
                        onChange={() => handleFilterChange('priceRange', range.value)}
                        className="mb-2"
                      />
                    ))}
                  </Form>
                </div>
              </Card.Body>
            </Card>
          </Col>
          
          {/* Lista de productos */}
          <Col lg={9}>
            {filteredProducts.length === 0 ? (
              <div className="text-center py-5 bg-light rounded">
                <h4>No se encontraron productos</h4>
                <p className="text-muted">Intenta con otros filtros de búsqueda</p>
                <Button variant="primary" onClick={resetFilters}>Mostrar todos los productos</Button>
              </div>
            ) : (
              <>
                {/* Contador de resultados */}
                <div className="mb-3">
                  <p className="text-muted">
                    Mostrando {filteredProducts.length} {filteredProducts.length === 1 ? 'producto' : 'productos'}
                  </p>
                </div>
                
                {view === 'grid' ? (
                  <Row>
                    {filteredProducts.map(product => (
                      <Col sm={6} md={4} xl={3} key={product.id} className="mb-4">
                        <ProductCard product={product} />
                      </Col>
                    ))}
                  </Row>
                ) : (
                  <div>
                    {filteredProducts.map(product => (
                      <Card key={product.id} className="mb-3">
                        <Row className="g-0">
                          <Col md={3}>
                            <div className="position-relative h-100">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="img-fluid rounded-start h-100 w-100"
                                style={{ objectFit: 'cover' }}
                              />
                              
                              {/* Badges */}
                              <div className="position-absolute top-0 start-0 p-2">
                                {product.isNew && (
                                  <Badge bg="primary" className="me-1">Nuevo</Badge>
                                )}
                                {product.discount > 0 && (
                                  <Badge bg="danger">{product.discount}% OFF</Badge>
                                )}
                              </div>
                            </div>
                          </Col>
                          
                          <Col md={9}>
                            <Card.Body>
                              <Card.Title>{product.name}</Card.Title>
                              <Card.Text className="text-muted small">{product.description}</Card.Text>
                              
                              <div className="d-flex justify-content-between align-items-center mt-3">
                                <div>
                                  {product.originalPrice && (
                                    <span className="text-decoration-line-through text-muted me-2">
                                      {new Intl.NumberFormat('es-MX', {
                                        style: 'currency',
                                        currency: 'MXN'
                                      }).format(product.originalPrice)}
                                    </span>
                                  )}
                                  
                                  <span className="fw-bold fs-5">
                                    {new Intl.NumberFormat('es-MX', {
                                      style: 'currency',
                                      currency: 'MXN'
                                    }).format(product.price)}
                                  </span>
                                </div>
                                
                                <Button 
                                  variant="primary" 
                                  href={`/producto/${product.id}`}
                                >
                                  Ver detalles
                                </Button>
                              </div>
                            </Card.Body>
                          </Col>
                        </Row>
                      </Card>
                    ))}
                  </div>
                )}
              </>
            )}
          </Col>
        </Row>
      </Container>
    </Layout>
  );
};

export default ProductListPage;