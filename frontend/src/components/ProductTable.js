

import React, { useState } from "react";
import axios from "axios";

function ProductTable({ products, onRefresh, apiBaseUrl, onShowHistory }) {
  const [editingId, setEditingId] = useState(null);
  const [edited, setEdited] = useState({});

  const startEdit = (p) => {
    setEditingId(p.id);
    setEdited({ ...p });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEdited({});
  };

  const saveEdit = async () => {
    try {
      await axios.put(`${apiBaseUrl}/api/products/${editingId}`, edited);
      alert("Product updated");
      cancelEdit();
      onRefresh();
    } catch (err) {
      alert("Failed to update");
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await axios.delete(`${apiBaseUrl}/api/products/${id}`);
    alert("Product deleted");
    onRefresh();
  };

  return (
    <table border="1" width="100%" cellPadding="8">
      <thead>
        <tr>
          <th>Name</th>
          <th>Unit</th>
          <th>Category</th>
          <th>Brand</th>
          <th>Stock</th>
          <th>Status</th>
          <th>Image</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan="8" style={{ textAlign: "center" }}>No products found</td>
          </tr>
        ) : (
          products.map((p) => (
            <tr key={p.id}>
              <td>
                {editingId === p.id ? (
                  <input
                    value={edited.name}
                    onChange={(e) =>
                      setEdited({ ...edited, name: e.target.value })
                    }
                  />
                ) : (
                  p.name
                )}
              </td>

              <td>
                {editingId === p.id ? (
                  <input
                    value={edited.unit}
                    onChange={(e) =>
                      setEdited({ ...edited, unit: e.target.value })
                    }
                  />
                ) : (
                  p.unit
                )}
              </td>

              <td>
                {editingId === p.id ? (
                  <input
                    value={edited.category}
                    onChange={(e) =>
                      setEdited({ ...edited, category: e.target.value })
                    }
                  />
                ) : (
                  p.category
                )}
              </td>

              <td>
                {editingId === p.id ? (
                  <input
                    value={edited.brand}
                    onChange={(e) =>
                      setEdited({ ...edited, brand: e.target.value })
                    }
                  />
                ) : (
                  p.brand
                )}
              </td>

              <td>
                {editingId === p.id ? (
                  <input
                    value={edited.stock}
                    onChange={(e) =>
                      setEdited({ ...edited, stock: e.target.value })
                    }
                  />
                ) : (
                  p.stock
                )}
              </td>

              <td>
                {editingId === p.id ? (
                  <input
                    value={edited.status}
                    onChange={(e) =>
                      setEdited({ ...edited, status: e.target.value })
                    }
                  />
                ) : (
                  p.status
                )}
              </td>

              <td>
                {p.image ? (
                  <img
                    src={`${apiBaseUrl}/uploads/${p.image}`}
                    alt="product"
                    width="60"
                  />
                ) : (
                  "No Image"
                )}
              </td>

              <td>
                {editingId === p.id ? (
                  <>
                    <button onClick={saveEdit}>Save</button>
                    <button onClick={cancelEdit}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(p)}>Edit</button>
                    <button onClick={() => deleteProduct(p.id)}>Delete</button>
                    <button onClick={() => onShowHistory(p)}>History</button>
                  </>
                )}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default ProductTable;