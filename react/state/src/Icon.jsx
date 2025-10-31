import { useState } from "react";

const Icon = () => {
  const [isEyeOff, setIsEyeOff] = useState(false);

  return (
    <div>
      {isEyeOff ? (
        <i
          onClick={() => setIsEyeOff((v) => !v)}
          className="ri-chat-smile-2-line"
        ></i>
      ) : (
        <i
          onClick={() => setIsEyeOff((v) => !v)}
          style={{ display: "none" }}
          className="ri-chat-smile-ai-3-fill"
        ></i>
      )}
    </div>
  );
};

export default Icon;

//   const icon1 = document.querySelector("#icon1");
//   const icon2 = document.querySelector("#icon2");

//   return (
//     <div>
//       <i
//         onClick={() => {
//           icon1.style.display = "none";
//           icon2.style.display = "block";
//         }}
//         id="icon1"
//         className="ri-chat-smile-2-line"
//       ></i>
//       <i
//         onClick={() => {
//           icon2.style.display = "none";
//           icon1.style.display = "block";
//         }}
//         style={{ display: "none" }}
//         id="icon2"
//         className="ri-chat-smile-ai-3-fill"
//       ></i>
//     </div>
