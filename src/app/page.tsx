import { PrismaClient } from '@prisma/client';
import PostCard from '@/components/PostCard'; 

const prisma = new PrismaClient();

async function getPosts() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      author: true, 
    },
  });
  return posts;
}

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <main className="bg-gray-900 min-h-screen text-white">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-5xl font-extrabold text-center mb-12">
          Metal and Rubber 
        </h1>
        
        {posts.length === 0 ? (
          <p className="text-center text-gray-400">Belum ada postingan. Coba buat satu!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}