import { data } from "../dagym";

const Name = () => {
  return (
    <div className="font-semibold">
      {
        data.result.centerList.find(
          (v) => v.gymName === "을지로 펄스핏 피트니스"
        ).gymName
      }
    </div>
  );
};

export default Name;
