import "./pagination.css";

const Pagination = ({ page, pages, setPage }) => {
  if (pages <= 1) return null;

  return (
    <div className="pagination">
      <button
        className="page-btn"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      {[...Array(pages)].map((_, i) => (
        <button
          key={i}
          className={`page-btn ${page === i + 1 ? "active" : ""}`}
          onClick={() => setPage(i + 1)}
        >
          {i + 1}
        </button>
      ))}

      <button
        className="page-btn"
        disabled={page === pages}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
