
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ManageProductPage from './pages/ManageProductPage';
import ProductDetailPage from './pages/ProductDetailPage';

import '@fontsource/kanit/300.css';
import '@fontsource/kanit/400.css';
import '@fontsource/kanit/500.css';
import '@fontsource/kanit/700.css';

// Test case

// const [searchTerm, setSearchTerm] = useState<string>('');

// const filteredProducts = products.filter((product) =>
//   product.name.toLowerCase().includes(searchTerm.toLowerCase())
// );

export default function App() {
  return(
    <BrowserRouter>
    <div className="min-h-screen bg-slate-50 text-slate-800" style={{ fontFamily: "'Kanit', sans-serif" }}>
      <Navbar />
      <main className='mx-auto max-w-6xl px-4 py-8'>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/manage" element={<ManageProductPage />} />
        </Routes>
      </main>
    </div>
    </BrowserRouter>
  );
}