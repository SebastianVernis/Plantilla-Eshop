import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import ContactPage from './pages/ContactPage';
import AccountPage from './pages/AccountPage';
import CustomerServicePage from './pages/CustomerServicePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/productos" element={<ProductListPage />} />
      <Route path="/producto/:id" element={<ProductDetailsPage />} />
      <Route path="/carrito" element={<CartPage />} />
      <Route path="/categoria/:category" element={<ProductListPage />} />
      <Route path="/ofertas" element={<ProductListPage />} />
      <Route path="/nuevos" element={<ProductListPage />} />
      <Route path="/contacto" element={<ContactPage />} />
      <Route path="/cuenta" element={<AccountPage />} />
      <Route path="/ayuda" element={<CustomerServicePage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}

export default App
