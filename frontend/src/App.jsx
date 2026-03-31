import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
//import Cliente from '../public/Cliente';
import Admin from './admin.jsx';
import Cliente from './cliente.jsx';
import HomePage from './homepage.jsx';
import ProdutosAdmin from './ProdutosAdmin.jsx';

function App() {
  return (
      <BrowserRouter>
        <nav style={{ padding: '1rem', background: '#333', color: '#fff' }}>
          <Link to="/" style={{ marginRight: '1rem', color: '#fff' }}>Loja</Link>
          <Link to="/admin" style={{ marginRight: '1rem', color: '#fff' }}>Admin</Link>
          <Link to="/cliente" style={{ color: '#fff' }}>Minha Conta</Link>
        </nav>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<Admin />} />
            <Route path="/admin/produtos" element={<ProdutosAdmin />} />
            <Route path="/cliente" element={<Cliente />} />

        </Routes>
      </BrowserRouter>
  );
}

export default App;