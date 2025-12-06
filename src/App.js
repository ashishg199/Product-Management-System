import React, { useEffect, useMemo, useState } from "react";
import { initialProducts } from "./data/products";
import ProductListView from "./components/ProductListView";
import ProductCardView from "./components/ProductCardView";
import ProductForm from "./components/ProductForm";
import Pagination from "./components/Pagination";

const PAGE_SIZE = 10;

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [viewMode, setViewMode] = useState("list"); // 'list' | 'card'
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingProduct, setEditingProduct] = useState(null);

  // 500ms debounce for search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim().toLowerCase());
      setCurrentPage(1); // reset to first page after search
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Filter products based on debounced search
  const filteredProducts = useMemo(() => {
    if (!debouncedSearch) return products;
    return products.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch)
    );
  }, [products, debouncedSearch]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE) || 1;
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return filteredProducts.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredProducts, currentPage]);

  const handleViewToggle = (mode) => {
    setViewMode(mode);
  };

  const handleAddOrUpdateProduct = (formData) => {
    if (editingProduct) {
      // update
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id ? { ...p, ...formData } : p
        )
      );
      setEditingProduct(null);
    } else {
      // add new
      const maxId = products.reduce((max, p) => (p.id > max ? p.id : max), 0);
      const newProduct = {
        id: maxId + 1,
        ...formData,
        tags: [],
        createdAt: new Date().toISOString(),
      };
      setProducts((prev) => [newProduct, ...prev]);
      setCurrentPage(1);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-semibold text-gray-800">
            Product Management System
          </h1>
        </div>
      </header>

      {/* Main layout */}
      <main className="max-w-6xl mx-auto px-4 py-6 grid gap-6 lg:grid-cols-3">
        {/* Left panel */}
        <section className="lg:col-span-2 space-y-4">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="text"
              placeholder="Search by product name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:max-w-xs rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            />

            {/* View toggle */}
            <div className="inline-flex rounded-md shadow-sm overflow-hidden border border-gray-200">
              <button
                className={`px-3 py-2 text-sm font-medium ${
                  viewMode === "list"
                    ? "bg-blue-500 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => handleViewToggle("list")}
              >
                List View
              </button>
              <button
                className={`px-3 py-2 text-sm font-medium border-l border-gray-200 ${
                  viewMode === "card"
                    ? "bg-blue-500 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-50"
                }`}
                onClick={() => handleViewToggle("card")}
              >
                Card View
              </button>
            </div>
          </div>

          {/* Products section */}
          <div className="bg-white rounded-lg shadow-sm p-4">
            {viewMode === "list" ? (
              <ProductListView
                products={paginatedProducts}
                onEdit={handleEdit}
              />
            ) : (
              <ProductCardView
                products={paginatedProducts}
                onEdit={handleEdit}
              />
            )}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </section>

        {/* Right panel – Form */}
        <section className="lg:col-span-1 lg:sticky lg:top-6 h-fit">
          <ProductForm
            editingProduct={editingProduct}
            onSubmit={handleAddOrUpdateProduct}
            onCancelEdit={handleCancelEdit}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
