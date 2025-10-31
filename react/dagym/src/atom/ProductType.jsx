const ProductType = () => {
  return (
    <div className="text-stone-400 text-xs font-semibold">
      {
        data.result.centerList.find(
          (v) => v.gymName === "을지로 펄스핏 피트니스"
        ).price.ProductType
      }
    </div>
  );
};

export default ProductType;
