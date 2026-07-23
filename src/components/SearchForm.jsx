export default function SearchForm({ onKeywordChange, inputRef, onFocusSearch, onReset }) {
  return (
    <>
      <div className="mb-3">
        <h2>검색</h2>
        <input
          ref={inputRef}
          type="email"
          className="form-control mb-2"
          id="keyword"
          placeholder="학습 항목 검색"
          onChange={e => onKeywordChange(e.target.value)}
        />
        <button className="btn btn-light" onClick={onFocusSearch}>
          검색창으로 이동
        </button>
        <button className="btn btn-danger" onClick={onReset}>
          초기화
        </button>
      </div>
    </>
  );
}
