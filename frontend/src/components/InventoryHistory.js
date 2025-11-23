
import React from "react";

function InventoryHistory({ history, product, onClose }) {
  return (
    <div
      style={{
        marginTop: "20px",
        padding: "12px",
        border: "1px solid #ccc",
        borderRadius: "5px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px",
        }}
      >
        <h3>Inventory History - {product.name}</h3>
        <button onClick={onClose}>Close</button>
      </div>

      {history.length === 0 ? (
        <p>No history available.</p>
      ) : (
        <table border="1" width="100%" cellPadding="8">
          <thead>
            <tr>
              <th>#</th>
              <th>Old Quantity</th>
              <th>New Quantity</th>
              <th>Date</th>
              <th>User</th>
            </tr>
          </thead>

          <tbody>
            {history.map((h, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{h.old_quantity || h.oldStock}</td>
                <td>{h.new_quantity || h.newStock}</td>
                <td>{h.change_date || h.timestamp}</td>
                <td>{h.user_info || h.changedBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default InventoryHistory;