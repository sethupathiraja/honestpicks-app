import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { notFound } from "next/navigation";

export const revalidate = 3600;

async function getProduct(slug) {
  await connectDB();
  return Product.findOne({ slug, published: true }).lean();
}

export async function generateMetadata({ params }) {
  const product = await getProduct(params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: { images: [product.image] },
  };
}

export default async function ProductDetailPage({ params }) {
  const product = await getProduct(params.slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.image,
    description: product.shortDescription,
    ...(product.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: 1,
          },
        }
      : {}),
  };

  return (
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="product-detail">
        <img src={product.image} alt={product.name} />
        <div>
          <h1>{product.name}</h1>
          {product.rating ? <div className="rating">★ {product.rating.toFixed(1)} / 5</div> : null}
          {product.price && !product.amazonPrice && !product.flipkartPrice ? (
            <div className="price">{product.price}</div>
          ) : null}
          <div dangerouslySetInnerHTML={{ __html: product.shortDescription }} />

          {(product.pros?.length > 0 || product.cons?.length > 0) && (
            <div className="pros-cons">
              <div>
                <strong>Pros</strong>
                <ul>{product.pros?.map((p, i) => <li key={i}>{p}</li>)}</ul>
              </div>
              <div>
                <strong>Cons</strong>
                <ul>{product.cons?.map((c, i) => <li key={i}>{c}</li>)}</ul>
              </div>
            </div>
          )}

          <div className="btn-row">
            {product.amazonUrl && (
              <a className="btn btn-amazon" href={`/go/${product._id}?to=amazon`} rel="nofollow sponsored noopener" target="_blank">
                Buy on Amazon{product.amazonPrice ? ` — ${product.amazonPrice}` : ""}
              </a>
            )}
            {product.flipkartUrl && (
              <a className="btn btn-flipkart" href={`/go/${product._id}?to=flipkart`} rel="nofollow sponsored noopener" target="_blank">
                Buy on Flipkart{product.flipkartPrice ? ` — ${product.flipkartPrice}` : ""}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
