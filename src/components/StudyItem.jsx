import { memo } from "react";

function StudyItem({ item, onToggleFavorite, isFavorited }) {
  console.log(`${item.id}번 ${item.title} 렌더`);

  return (
    <>
      <div className="list-group-item">
        <h3>
          {item.id}. {item.title}
        </h3>
        <p>{item.desc}</p>
        <p>
          분류 : {item.category} / 난이도 : {item.level}
        </p>
        <button
          className={`btn ${isFavorited ? "btn-primary" : "btn-light"}`}
          onClick={() => {
            onToggleFavorite(item.id);
          }}
        >
          {isFavorited ? "★ 즐겨찾기 해제" : "☆ 즐겨찾기 추가"}
        </button>
      </div>
    </>
  );
}

export default memo(StudyItem);
