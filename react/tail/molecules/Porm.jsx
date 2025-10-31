import { useState } from "react";
import Condition from "../atom/Condition";
import Input from "../atom/Input";

const Porm = (props) => {
  const [value, setValue] = useState("");

  return (
    <>
      <Input
        {...props}
        change={(e) => {
          setValue((v) => e.target.value);
        }}
      />
      <div className="flex">
        {props.validations.map((v) => (
          <Condition text={v} />
        ))}
      </div>
    </>
  );
};

export default Porm;
