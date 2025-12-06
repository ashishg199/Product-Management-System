import React from "react";

const ProductListView = ({ products, onEdit }) => {
  if (!products || products.length === 0) {
    return (
      <p className="text-gray-500 text-center">
        No products found.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm text-left border-collapse">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 font-medium text-gray-700 border-b">
              Name
            </th>
            <th className="px-4 py-2 font-medium text-gray-700 border-b">
              Category
            </th>
            <th className="px-4 py-2 font-medium text-gray-700 border-b">
              Price (₹)
            </th>
            <th className="px-4 py-2 font-medium text-gray-700 border-b">
              Stock
            </th>
            <th className="px-4 py-2 font-medium text-gray-700 border-b">
              Active
            </th>
            <th className="px-4 py-2 font-medium text-gray-700 border-b">
              Created At
            </th>
            <th className="px-4 py-2 font-medium text-gray-700 border-b">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="px-4 py-2 border-b text-gray-800">{p.name}</td>
              <td className="px-4 py-2 border-b text-gray-600">
                {p.category}
              </td>
              <td className="px-4 py-2 border-b text-gray-800">
                {p.price}
              </td>
              <td className="px-4 py-2 border-b text-gray-800">
                {p.stock}
              </td>
              <td className="px-4 py-2 border-b">
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                    p.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {p.isActive ? "Yes" : "No"}
                </span>
              </td>
              <td className="px-4 py-2 border-b text-gray-500">
                {new Date(p.createdAt).toLocaleDateString()}
              </td>
              <td className="px-4 py-2 border-b">
                <button
                  onClick={() => onEdit(p)}
                  className="text-xs px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductListView;
