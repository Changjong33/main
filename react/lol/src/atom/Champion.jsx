const Champion = ({ full, name }) => {
  return (
    <div className="flex flex-col">
      <div>
        <img
          src={"https://ddragon.leagueoflegends.com/cdn/15.21.1/img/champion/"}
          alt=""
        />
      </div>
      <div>{name}</div>
    </div>
  );
};

export default Champion;
