import { data } from "../dagym";

const Address = () => {
  return (
    <div className="text-stone-400 text-xs">
      {
        data.result.centerList.find(
          (v) => v.gymName === "을지로 펄스핏 피트니스"
        ).address
      }
    </div>
  );
};

export default Address;
