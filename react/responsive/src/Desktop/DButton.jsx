import { useHover } from "@uidotdev/usehooks";

const DButton = () => {
  const [ref, hovering] = useHover();

  return (
    <button
      ref={ref}
      style={{
        width: "400px",
        height: "500px",
        backgroundColor: hovering ? "pink" : "green",
      }}
    >
      으악
    </button>
  );
};

export default DButton;
