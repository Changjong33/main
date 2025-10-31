const Input = ({ abc }) => {
  return (
    <div
      style={{
        border: "1px solid #ebebeb",
        width: "fit-contents",
        padding: "4px 6px",
      }}
    >
      <input
        onChange={abc}
        style={{ outline: "none", border: "none" }}
        placeholder=""
        type="text"
      />
    </div>
  );
};

export default Input;
