import { categoryAccentClass } from "@/lib/categoryColor";

export default function ProductCard({ product }) {
  // Direct affiliate link — Amazon preferred, fall back to Flipkart
  const buyUrl = product.amazonUrl
    ? `/go/${product._id}?to=amazon`
    : `/go/${product._id}?to=flipkart`;

  // Calculate discount % if both prices exist
  let discount = null;
  if (product.originalPrice && product.amazonPrice) {
    const orig = parseFloat(product.originalPrice.replace(/[^0-9.]/g, ""));
    const curr = parseFloat(product.amazonPrice.replace(/[^0-9.]/g, ""));
    if (orig > curr) discount = Math.round(((orig - curr) / orig) * 100);
  }

  return (
    <a
      href={buyUrl}
      className="card"
      rel="nofollow sponsored noopener"
      target="_blank"
    >
      {product.featured && <span className="featured-badge">🔥 Hot</span>}
      {discount && <span className="deal-badge">{discount}% off</span>}

      <div className="card-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <div className="card-body">
        {product.category && (
          <span className={`category-tag ${categoryAccentClass(product.category)}`}>
            {product.category}
          </span>
        )}
        <div className="card-name">{product.name}</div>
        {product.rating ? (
          <div className="card-rating">{"★".repeat(Math.round(product.rating))} {product.rating.toFixed(1)}</div>
        ) : null}
        <div className="card-price-row">
          {product.amazonPrice && <span className="card-price">{product.amazonPrice}</span>}
          {product.originalPrice && <span className="card-original-price">{product.originalPrice}</span>}
          {discount && <span className="card-savings">Save {discount}%</span>}
        </div>
        <span className="card-buy-btn">Buy on Amazon →</span>
      </div>
    </a>
  );
}
