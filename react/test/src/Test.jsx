const Test = (props) => {
  const color = {
    Primary: "#205BF3",
    Secondary: "#478DF5",
  };
  const shape = {
    Hard: "0px",
    Smooth: "5px",
    Circle: "10px",
  };

  return (
    <button
      style={{
        backgroundColor: color[props.a],
        borderRadius: shape[props.b],
        padding: "10px 45px",
        border: "none",
      }}
    >
      Button
    </button>
  );
};

export default Test;
