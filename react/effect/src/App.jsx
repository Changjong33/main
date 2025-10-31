import { useEffect, useState } from "react";
import Hi from "./molecules/Hi";
import { CircleLoader } from "react-spinners";
import Category from "./atom/Category";

function App() {
  const [data, setdata] = useState([]);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((v) => setdata((prev) => v.products));
  }, []);

  useEffect(() => {
    setTimeout(() => setVisible(false), 3000);
  }, []);

  if (visible)
    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircleLoader color={"red"} />
      </div>
    );
  const uniqueCategories = ["all", ...new Set(data.map((v) => v.category))];
  return (
    <>
      <div style={{ display: "flex", gap: "10px", margin: "10px" }}>
        {uniqueCategories.map((category) => (
          <Category category={category} />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)" }}>
        {data.map((v) => (
          <Hi {...v} />
        ))}
      </div>
    </>
  );
}

export default App;
