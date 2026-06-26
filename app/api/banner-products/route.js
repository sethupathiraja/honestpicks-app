import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

export async function GET() {
  await connectDB();
  const categories = await Product.distinct("category", {
    published: true,
    category: { $nin: [null, ""] },
  });
  const result = {};
  for (const cat of categories.slice(0, 4)) {
    const products = await Product.find({ published: true, category: cat })
      .sort({ createdAt: -1 })
      .limit(3)
      .select("name image amazonPrice originalPrice amazonUrl _id")
      .lean();
    if (products.length > 0) result[cat] = products;
  }
  return NextResponse.json(result);
}
