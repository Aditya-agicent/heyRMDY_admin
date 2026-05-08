import { generateReadUrl } from "@/helper/awsUrl";
import { prisma } from "@/lib/prisma";
import { serialize } from "@/lib/serialize";
import { NextResponse } from "next/server";

export async function GET() {
  try {

const blogs = await prisma.blogs.findMany({
  include: {
    blog_categories: {
      include: {
        mstr_categories: true,
      },
    },
    blog_media: true,
  },
});

const formattedBlogs = await Promise.all(
  blogs.map(async (blog) => ({
    ...blog,

    blog_media: await Promise.all(
      blog.blog_media.map(async (media) => ({
        ...media,

        media_url: await generateReadUrl(media.media_url),
      }))
    ),
  }))
);
    return NextResponse.json(
  { message: "all blogs found", blogs: serialize(formattedBlogs) },
  {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  }
);

  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}




