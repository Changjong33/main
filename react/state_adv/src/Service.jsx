import { useState } from "react";

const Service = ({ isNecessary, detail, hasLink = false }) => {
  const [isClick, setIsClick] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div
        onClick={() => {
          setIsClick((v) => !v);
        }}
        style={{
          display: "flex",
          alignItems: "center",
          color: isClick ? "black" : "#ebebeb",
        }}
      >
        <span>[{isNecessary ? "필수" : "선택"}]</span>
        <span>{detail}</span>
      </div>
      <span>{hasLink && "보기"}</span>
    </div>
    // <div style={{ display: "flex", gap: "40px" }}>
    //   <div>
    //     <div
    //       style={{ color: isClick ? "black" : "#ebebeb" }}
    //       onClick={() => setIsClick((v) => !v)}
    //     >
    //       {text}
    //     </div>
    //   </div>
    //   <div>보기</div>
    // </div>
  );
};

export default Service;
