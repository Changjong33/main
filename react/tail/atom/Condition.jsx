const Condition = ({ text, isValid = false }) => {
  const result = isValid ? "text-green-200" : "text-slate-200";

  return (
    <div>
      <i className={`${result}`} class="ri-scissors-fill"></i>
      <span className={`${result}`}>{text}</span>
    </div>
  );
};

export default Condition;
