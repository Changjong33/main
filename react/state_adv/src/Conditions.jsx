import { useState } from "react";

const Conditions = ({ text, a }) => {
  return (
    <div
      style={{
        backgroundColor: "black",
        width: "400px",
        display: "flex",
        justifyContent: "space-between",
        padding: "30px 20px",
      }}
    >
      <div>
        <span style={{ color: "white" }}>{a && "[필수] "}</span>
        <span style={{ color: "white" }}>{text}</span>
      </div>
      <span style={{ color: "gray" }}>></span>
    </div>
  );
};

export default Conditions;
