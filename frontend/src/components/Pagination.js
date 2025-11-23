
import React from "react";

function Pagination({ page, totalPages, onChange }) {
  const prevPage = () => {
    if (page > 1) onChange(page - 1);
  };

  const nextPage = () => {
    if (page < totalPages) onChange(page + 1);
  };

  return (
    <div style={{ marginTop: "16px", display: "flex", gap: "10px" }}>
      <button onClick={prevPage} disabled={page === 1}>
        Previous
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button onClick={nextPage} disabled={page === totalPages}>
        Next
      </button>
    </div>
  );
}

export default Pagination;