function ProductCard({ product, onSelect }) {
  return (
    <div className="product-card" onClick={() => onSelect(product)}>
      <img className="product-image" src={product.image} alt={product.title} />

      <h2 className="product-title">{product.title}</h2>

      <p className="product-price">${product.price}</p>

      <p className="product-category">{product.category}</p>
    </div>
  );
}

export default ProductCard;
