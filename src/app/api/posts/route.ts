import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: { 
        author: {
          select: {
            username: true
          }
        }
      }
    });
    return NextResponse.json(posts);
  } catch (error) {
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, slug, content, featuredImage } = body;


    const authorId = '123'; 

    const newPost = await prisma.post.create({
      data: {
        title,
        slug,
        content,
        featuredImage,
        authorId: authorId,
      },
    });

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    console.error("Gagal membuat post:", error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}