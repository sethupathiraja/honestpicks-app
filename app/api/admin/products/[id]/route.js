import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import slugify from "slugify";
import { revalidatePath } from "next/cache";

export async function GET(req, { params }) {
  await connectDB();
  const product = await Product.findById(params.id).lean();
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(product);
}

export async function PUT(req, { params }) {
  await connectDB();
  const data = await req.json();
  if (data.name) data.slug = slugify(data.name, { lower: true, strict: true });

  const product = await Product.findByIdAndUpdate(params.id, data, { new: true });
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/products/${product.slug}`);

  return NextResponse.json(product);
}

export async function DELETE(req, { params }) {
  await connectDB();
  const product = await Product.findByIdAndDelete(params.id);

  revalidatePath("/");
  revalidatePath("/products");
  if (product?.slug) revalidatePath(`/products/${product.slug}`);

  return NextResponse.json({ ok: true });
}
