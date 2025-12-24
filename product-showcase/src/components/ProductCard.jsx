import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className={`card ${!product.inStock ? "out" : ""}`}>

      {product.image && (
        <img src={product.image} alt={product.name} />
      )}

      <h3>{product.name}</h3>
      <p>${product.price}</p>

      {product.isFeatured && <span className="featured">Featured</span>}

      {product.price > 100 && <p className="premium">Premium Product</p>}

      {!product.inStock && <p className="badge">Out of Stock</p>}
    </div>
  );
}

export default ProductCard;
