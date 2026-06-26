import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import slugify from "slugify";
import { revalidatePath } from "next/cache";

export async function GET() {
  await connectDB();
  const posts = await Post.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json(posts);
}

export async function POST(req) {
  await connectDB();
  const data = await req.json();
  const slug = slugify(data.title, { lower: true, strict: true });
  const post = await Post.create({ ...data, slug });

  revalidatePath("/");
  revalidatePath("/blog");

  return NextResponse.json(post, { status: 201 });
}
