"use client"; // al setear esto convertimos el componente de Server Component a Client Component y todos sus componentes dentro tambien seran Client components

const ProductCardButton = () => {
  return (
    <button onClick={() => console.log("add to cart")}>Add to cart</button>
  );
};

export default ProductCardButton;
