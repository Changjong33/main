import { toast } from "react-toastify";
import { useLoLLine } from "../store/store";

const Name = ({ name }) => {
  const updateLine = useLoLLine((state) => state.updateLine);
  const notify = () => toast(`${name} 선택이 되었습니다!`);
  return (
    <span
      onClick={() => {
        updateLine(name);
        notify();
      }}
    >
      {name}
    </span>
  );
};

export default Name;
