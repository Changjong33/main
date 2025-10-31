const Box = ({ text }) => {
  return (
    <div className="w-30 h-30 flex justify-center items-center rounded-2xl bg-lime-400 text-2xl text-orange-700">
      {text}
    </div>
  );
};

export default Box;
