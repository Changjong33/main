const Input = ({ placeholder, change }) => {
  return (
    <div className="p-2 border rounded-md w-sm h-10 border-gray-400">
      <input
        onChange={change}
        placeholder={placeholder}
        className="w-auto focus:outline-0"
        type="text"
      />
    </div>
  );
};

export default Input;
