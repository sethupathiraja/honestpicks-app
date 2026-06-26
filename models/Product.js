import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    image: { type: String, required: true }, // URL to product image
    price: { type: String }, // legacy/general display price, kept for backward compatibility
    amazonPrice: { type: String },
    flipkartPrice: { type: String },
    originalPrice: { type: String }, // MRP / crossed-out price for showing discount %
    rating: { type: Number, min: 0, max: 5 },
    shortDescription: { type: String },
    pros: [{ type: String }],
    cons: [{ type: String }],
    category: { type: String, index: true },

    // Affiliate destinations — at least one required
    amazonUrl: { type: String },
    flipkartUrl: { type: String },

    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
