import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Click from "@/models/Click";

// Visited as /go/<productId>?to=amazon  or  /go/<productId>?to=flipkart
export async function GET(req, { params }) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const destination = searchParams.get("to") === "flipkart" ? "flipkart" : "amazon";

  const product = await Product.findById(params.id).lean();
  if (!product) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  const url = destination === "flipkart" ? product.flipkartUrl : product.amazonUrl;
  if (!url) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Fire-and-forget click log — don't block the redirect on it
  Click.create({
    product: product._id,
    destination,
    referer: req.headers.get("referer") || "",
  }).catch(() => {});

  return NextResponse.redirect(url);
}
