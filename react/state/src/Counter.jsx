const Counter = ({ p, a, b }) => {
  return (
    <>
      <div onClick={a} style={b}>
        <i className="ri-arrow-down-s-line"></i>
        {p}
      </div>
    </>
  );
};

export default Counter;
