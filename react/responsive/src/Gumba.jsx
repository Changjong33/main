import { useMouse } from "@uidotdev/usehooks";

const Gumba = () => {
  const [mouse, ref] = useMouse();

  return (
    <div
      style={{
        position: "relative",
        top: mouse.y,
        left: mouse.x,
        width: "50px",
        height: "50px",
        cursor: "none",
        transform: "translate(-25px, -25px)",
      }}
    >
      <img
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          cursor: "none",
        }}
        src={"bear.png"}
        alt=""
      />
    </div>
  );
};

export default Gumba;
