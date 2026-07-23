import StudyItem from "./StudyItem";

export default function StudyList({ items, onToggleFavorite, favoriteIds }) {
  return (
    <>
      <div className="mb-3">
        <h2>학습목록</h2>
        <ul className="list-group">
          {items.map(item => (
            <StudyItem
              key={item.id}
              item={item}
              onToggleFavorite={onToggleFavorite}
              isFavorited={favoriteIds.includes(item.id)}
            />
          ))}
        </ul>
      </div>
    </>
  );
}
