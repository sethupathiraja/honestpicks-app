import mongoose from "mongoose";

const ClickSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    destination: { type: String, enum: ["amazon", "flipkart"], required: true },
    referer: { type: String }, // which page on your site sent the click
  },
  { timestamps: true }
);

export default mongoose.models.Click || mongoose.model("Click", ClickSchema);
