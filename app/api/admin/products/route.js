import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import slugify from "slugify";
import { revalidatePath } from "next/cache";

export async function GET() {
  await connectDB();
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json(products);
}

export async function POST(req) {
  await connectDB();
  const data = await req.json();

  if (!data.amazonUrl) {
    return NextResponse.json(
      { error: "Amazon affiliate URL is required" },
      { status: 400 }
    );
  }

  const slug = slugify(data.name, { lower: true, strict: true });
  const product = await Product.create({ ...data, slug });

  revalidatePath("/");
  revalidatePath("/products");

  return NextResponse.json(product, { status: 201 });
}
