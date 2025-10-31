import { useState } from "react";

const Age = () => {
  const [data, setData] = useState({ name: "정우", age: 1 });

  const old = () => {
    setData((prev) => {
      if (prev.age >= 7) return { name: "초딩정우", age: prev.age + 1 };
      else return { name: "정우", age: prev.age + 1 };
    });
  };

  return (
    <>
      <span>{data.name}</span>
      <button onClick={old}>나이: {data.age}</button>
    </>
  );
};

export default Age;
