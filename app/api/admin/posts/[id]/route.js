import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import slugify from "slugify";
import { revalidatePath } from "next/cache";

export async function GET(req, { params }) {
  await connectDB();
  const post = await Post.findById(params.id).lean();
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function PUT(req, { params }) {
  await connectDB();
  const data = await req.json();
  if (data.title) data.slug = slugify(data.title, { lower: true, strict: true });

  const post = await Post.findByIdAndUpdate(params.id, data, { new: true });
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);

  return NextResponse.json(post);
}

export async function DELETE(req, { params }) {
  await connectDB();
  const post = await Post.findByIdAndDelete(params.id);

  revalidatePath("/");
  revalidatePath("/blog");
  if (post?.slug) revalidatePath(`/blog/${post.slug}`);

  return NextResponse.json({ ok: true });
}
