import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';

export async function POST(request: Request): Promise<NextResponse> {
  const filename = request.headers.get('x-vercel-filename');

  if (!filename || !request.body) {
    return new NextResponse('Bad request: No filename or body provided', { status: 400 });
  }

  try {
    const blob = await put(filename, request.body, {
      access: 'public',
      addRandomSuffix: true
    });

    return NextResponse.json(blob);
  } catch (error) {
    console.error("Error uploading to Vercel Blob:", error);

    return new NextResponse('Internal server error: Failed to upload file', { status: 500 });
  }
}