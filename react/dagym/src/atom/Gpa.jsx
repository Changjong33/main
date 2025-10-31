const Gpa = ({ score, comments }) => {
  return (
    <div className="gap-1 flex">
      <i className="ri-star-fill text-amber-300 text-xs"></i>
      <div className="text-amber-300 text-xs font-semibold">{score}</div>
      <div className="text-xs text-stone-400">({comments})</div>
    </div>
  );
};

export default Gpa;
