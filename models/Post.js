import mongoose from "mongoose";

const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    coverImage: { type: String },
    excerpt: { type: String },
    content: { type: String, required: true }, // stored as HTML from the admin editor
    relatedProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Post || mongoose.model("Post", PostSchema);
