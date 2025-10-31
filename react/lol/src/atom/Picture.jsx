const Picture = ({ full }) => {
  return (
    <div className="w-20 h-20">
      <img
        className="w-full h-full"
        src={`https://ddragon.leagueoflegends.com/cdn/15.21.1/img/champion/${full}`}
        alt=""
      />
    </div>
  );
};

export default Picture;
