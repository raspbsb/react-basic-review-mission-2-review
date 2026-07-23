const categories = [
  { value: "all", label: "전체" },
  { value: "concept", label: "concept" },
  { value: "library", label: "library" },
  { value: "hook", label: "hook" },
];

export default function CategoryFilter({ category, onCategoryChange }) {
  return (
    <>
      <div className="mb-3">
        <h2>카테고리 필터</h2>
        <div className="d-flex gap-2 mb-2">
          {categories.map((item, idx) => (
            <button
              className={`btn btn-light ${category === item.value ? "active" : ""}`}
              key={idx}
              onClick={() => onCategoryChange(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
