export default function ({ summary, renderCount }) {
  return (
    <>
      <h2>Summary</h2>
      <div className="d-flex gap-2">
        <p>전체 항목 : {summary.total}개</p>
        <p>현재 표시 : {summary.visible}개</p>
      </div>
      <div className="d-flex gap-2">
        <p>즐겨찾기 : {summary.favorite}개</p>
        <p>App 렌더링 횟수 : {renderCount.current}회</p>
      </div>
    </>
  );
}
