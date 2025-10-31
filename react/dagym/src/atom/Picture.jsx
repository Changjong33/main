import { data } from "../dagym";

const Picture = () => {
  return (
    <div className="w-32 h-36">
      <img
        className="w-full h-full object-cover rounded-lg"
        src={`${
          data.result.centerList.find(
            (v) => v.gymName === "을지로 펄스핏 피트니스"
          ).gymPhotoSmall
        }`}
        alt=""
      />
    </div>
  );
};

export default Picture;
