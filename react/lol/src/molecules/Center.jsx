import Name from "../atom/Name";
import Picture from "../atom/Picture";

const Center = (props) => {
  return (
    <div>
      <Picture {...props} />
      <Name {...props} />
    </div>
  );
};

export default Center;
