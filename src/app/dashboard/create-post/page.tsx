'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreatePostPage() {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      alert('Silakan pilih gambar utama terlebih dahulu.');
      return;
    }

    setIsLoading(true);

    try {
      const uploadResponse = await fetch(`/api/upload`, {
        method: 'POST',
        headers: { 'x-vercel-filename': file.name },
        body: file,
      });
      
      if (!uploadResponse.ok) {
        throw new Error('Gagal mengunggah gambar.');
      }

      const { url: imageUrl } = await uploadResponse.json();

      const postResponse = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          slug,
          content,
          featuredImage: imageUrl, 
        }),
      });

      if (!postResponse.ok) {
        throw new Error('Gagal membuat post');
      }

      router.push('/');
      router.refresh();
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan saat memproses postingan');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center">Buat Postingan Baru</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-300">
              Judul
            </label>
            <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" required />
          </div>
          <div>
            <label htmlFor="slug" className="block text-sm font-medium text-gray-300">
              Slug (untuk URL)
            </label>
            <input id="slug" type="text" value={slug} onChange={(e) => setSlug(e.target.value)} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" required />
          </div>

          <div>
            <label htmlFor="featuredImage" className="block text-sm font-medium text-gray-300">
              Gambar Utama
            </label>
            <input
              id="featuredImage"
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="mt-1 block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-500 file:text-white hover:file:bg-indigo-600"
              required
            />
          </div>

          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-300">
              Konten (mendukung MDX)
            </label>
            <textarea id="content" rows={10} value={content} onChange={(e) => setContent(e.target.value)} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" required />
          </div>
          
          <div>
            <button type="submit" disabled={isLoading} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-500">
              {isLoading ? 'Memproses...' : 'Simpan Postingan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}