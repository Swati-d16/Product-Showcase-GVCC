import { useState, useMemo } from "react";
import { useProducts, useCategories } from "@/hooks/useProducts";
import { Product } from "@/types/product";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductGrid } from "@/components/ProductGrid";
import { Pagination } from "@/components/Pagination";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { useDebounce } from "@/hooks/useDebounce";

const PRODUCTS_PER_PAGE = 6;

const Index = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const debouncedSearch = useDebounce(search, 300);

  const { data: categoriesData } = useCategories();
  const { data, isLoading } = useProducts({
    search: debouncedSearch,
    category,
    page,
    limit: PRODUCTS_PER_PAGE,
  });

  const categories = useMemo(() => categoriesData || [], [categoriesData]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        {/* Hero Section */}
        <section className="mb-10 text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            Discover Premium Products
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collection of high-quality products. Find what you need and get in touch for personalized assistance.
          </p>
        </section>

        {/* Filters */}
        <section className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <SearchBar
              value={search}
              onChange={handleSearchChange}
              placeholder="Search products..."
            />
            <div className="text-sm text-muted-foreground">
              {data?.total ? `${data.total} product${data.total !== 1 ? 's' : ''} found` : ''}
            </div>
          </div>
          
          {categories.length > 0 && (
            <CategoryFilter
              categories={categories}
              selected={category}
              onSelect={handleCategoryChange}
            />
          )}
        </section>

        {/* Product Grid */}
        <section className="mb-8">
          <ProductGrid
            products={data?.products || []}
            isLoading={isLoading}
            onViewDetails={setSelectedProduct}
          />
        </section>

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <section className="mt-8">
            <Pagination
              currentPage={page}
              totalPages={data.totalPages}
              onPageChange={setPage}
            />
          </section>
        )}
      </main>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default Index;
