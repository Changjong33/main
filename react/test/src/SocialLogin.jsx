const SocialLogin = (props) => {
  const color = {
    blue: "#1877F2",
    black: "#000000",
    pink: "#EA4C89",
    purple: "#9146FF",
  };
  const icon = {
    unhappy: "ri-emotion-unhappy-line",
    happy: "ri-emotion-line",
    sad: "ri-emotion-sad-line",
    skull: "ri-skull-2-line",
  };

  return (
    <button
      style={{
        color: "white",
        border: "none",
        borderRadius: "8px",
        padding: "25px 30px",
        backgroundColor: color[props.color],
        fontSize: "30px",
      }}
    >
      <i className={icon[props.class]} style={{ marginRight: "10px" }}></i>
      Login via {props.name}
    </button>
  );
};

export default SocialLogin;
