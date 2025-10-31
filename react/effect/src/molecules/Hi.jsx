import Img from "../atom/Img";
import Title from "../atom/Title";
import Price from "../atom/Price";
import Kind from "../atom/kind";

const Hi = (props) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Img {...props} />
      <Kind {...props} />
      <Title {...props} />
      <Price {...props} />
    </div>
  );
};

export default Hi;
