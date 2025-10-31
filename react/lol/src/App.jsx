import { ToastContainer } from "react-toastify";
import { data } from "./champ";
import Center from "./molecules/Center";
import { useChamp } from "./store/store";
import { useLoLLine } from "./store/store";

function App() {
  const champion = Object.values(data.data);
  const line = useLoLLine((state) => state.line);
  return (
    <>
      <div className="container grid grid-cols-6">
        <button onClick={() => console.log(line)}>선택된 챔프 이름</button>
        {champion.map((v) => {
          return <Center full={v.image.full} name={v.name} />;
        })}
      </div>
      <ToastContainer />
    </>
  );
}

export default App;
