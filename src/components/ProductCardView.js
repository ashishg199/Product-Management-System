import React from "react";

const ProductCardView = ({ products, onEdit }) => {
  if (!products || products.length === 0) {
    return (
      <p className="text-gray-500 text-center mt-6">
        No products found.
      </p>
    );
  }

  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <div
          key={p.id}
          className="border rounded-lg p-4 shadow-sm bg-white hover:shadow-md transition"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold text-gray-800">{p.name}</h3>
            <span
              className={`text-xs font-semibold px-2 py-1 rounded-full ${
                p.isActive
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {p.isActive ? "Active" : "Inactive"}
            </span>
          </div>

          {/* Category */}
          <p className="text-sm text-gray-500 mb-1 font-medium">
            {p.category}
          </p>

          {/* Price */}
          <p className="text-base font-semibold mb-1">₹{p.price}</p>

          {/* Stock */}
          <p className="text-sm text-gray-600 mb-3">Stock: {p.stock}</p>

          {/* Description */}
          {p.description && (
            <p className="text-sm text-gray-500 mb-3">
              {p.description.length > 80
                ? p.description.slice(0, 77) + "..."
                : p.description}
            </p>
          )}

          {/* Created at */}
          <p className="text-xs text-gray-400 mb-4">
            Added on {new Date(p.createdAt).toLocaleDateString()}
          </p>

          {/* Edit button */}
          <button
            onClick={() => onEdit(p)}
            className="text-sm px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600"
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductCardView;
