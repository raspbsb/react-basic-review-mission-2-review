import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import CategoryFilter from "./components/CategoryFilter";
import SearchForm from "./components/SearchForm";
import StudyList from "./components/StudyList";
import StudySummary from "./components/StudySummary";
import StudyData from "./data/data.json";

// console.log(StudyData);

function App() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoriteOnly, setFavoriteOnly] = useState(false);

  const searchInputRef = useRef(null);
  const renderCount = useRef(0);
  renderCount.current += 1;

  const filteredData = useMemo(() => {
    return StudyData.filter(item => {
      const matchedKeyword = item.title.toLowerCase().includes(keyword.toLowerCase());
      const matchedCategory = category === "all" || item.category === category;
      const matchedFavorite = !favoriteOnly || favoriteIds.includes(item.id);

      return matchedCategory && matchedKeyword && matchedFavorite;
    });
  }, [keyword, category, favoriteIds, favoriteOnly]);

  // useEffect(() => {
  //   console.log(filteredData);
  // }, [filteredData]);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  const handleToggleFavorite = useCallback(id => {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id],
    );
  }, []);

  const handleReset = () => {
    setKeyword("");
    setCategory("all");
    setFavoriteIds([]);
    setFavoriteOnly(false);
    searchInputRef.current.value = "";
  };

  const handleSearchFocus = () => {
    searchInputRef.current?.focus();
  };

  const summary = {
    total: StudyData.length,
    visible: filteredData.length,
    favorite: favoriteIds.length,
  };

  return (
    <>
      <div className="container">
        <h1>React Mission 8</h1>
        <div className="card p-2 my-3">
          {/* 매개변수를 받지 않고 setKeyword가 하는 일을 그대로 물려주면 똑같은 결과가 나옴 */}
          <SearchForm
            onKeywordChange={setKeyword}
            inputRef={searchInputRef}
            onFocusSearch={handleSearchFocus}
            onReset={handleReset}
          />
        </div>
        <div className="card p-2 my-3">
          <CategoryFilter category={category} onCategoryChange={setCategory} />
          <button
            className={`btn ${favoriteOnly ? "btn-primary" : "btn-secondary"}`}
            onClick={() => {
              setFavoriteOnly(prev => !prev);
            }}
          >
            {favoriteOnly ? "전체 항목 보기" : "즐겨찾기만 보기"}
          </button>
        </div>

        <div className="card p-2 my-3">
          <StudySummary summary={summary} renderCount={renderCount} />
        </div>
        <div className="card p-2 my-3">
          <StudyList
            items={filteredData}
            onToggleFavorite={handleToggleFavorite}
            favoriteIds={favoriteIds}
          />
        </div>
      </div>
    </>
  );
}

export default App;
