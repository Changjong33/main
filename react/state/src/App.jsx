import Counter from "./Counter";
import { useState } from "react";

function App() {
  const [color, colorchange] = useState("gray");
  const [color1, colorchange1] = useState("gray");
  const [color2, colorchange2] = useState("gray");
  const [color3, colorchange3] = useState("gray");
  const [adisabled, setdisabled] = useState(true);

  return (
    <>
      <Counter
        p="서브스"
        a={() => colorchange((v) => (v == "gray" ? "black" : "gray"))}
        b={{ color: color }}
      />
      <Counter
        p="개인정보"
        a={() => colorchange1((v) => (v == "gray" ? "black" : "gray"))}
        b={{ color: color1 }}
      />
      <Counter
        p="마켓팅"
        a={() => colorchange2((v) => (v == "gray" ? "black" : "gray"))}
        b={{ color: color2 }}
      />
      <Counter
        p="광고성 ㅁㄴㅇㄻㄴㅇㄹ"
        a={() => colorchange3((v) => (v == "gray" ? "black" : "gray"))}
        b={{ color: color3 }}
      />
      <button
        {() =>
          setdisabled((v) => {
            if (
              color == "black" &&
              color1 == "black" &&
              color2 == "black" &&
              color3 == "black"
            ) {
              return (v = !v);
            }
          })
        }
        disabled={adisabled}
      >
        다음
      </button>
    </>
  );
}

export default App;
