import './App.css';
import { Header } from './components/Header';
import { ResultsMeta } from './components/ResultsMeta';
import { ProductGrid } from './components/ProductGrid';
import { useSearch } from './hooks/useSearch';
import { useProducts } from './hooks/useProducts';

function App() {
  const { searchQuery, handleSearch } = useSearch();
  const { products, loading, error, total } = useProducts({ search: searchQuery });

  return (
    <div className="min-h-screen bg-eneba-purple">
      <div className="max-w-6xl mx-auto px-6 pt-10 pb-10">
        <Header onSearch={handleSearch} />
        
        {loading && (
          <div className="text-center text-white/70 py-16">
            Loading products...
          </div>
        )}

        {error && (
          <div className="text-center text-red-400 py-16">
            Error: {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <ResultsMeta total={total} />
            <ProductGrid products={products} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
