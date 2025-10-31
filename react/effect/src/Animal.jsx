import { useEffect, useState } from "react";

const Animal = () => {
  const [test, setTest] = useState(false);
  const [newData, setNewData] = useState(false);
  const animal = test ? "토끼" : "거북이";
  useEffect(() => {
    fetch("https://dummyjson.com/test")
      .then((res) => res.json())
      .then(console.log);
  }, [newData]);
  return (
    <div
      onClick={() => {
        setTest((prev) => !prev);
      }}
    >
      {animal}
      <button onClick={() => setNewData((prev) => !prev)}>데이터 갱신</button>
    </div>
  );
};

export default Animal;
