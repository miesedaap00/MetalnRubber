import Image from 'next/image';
import Link from 'next/link';
import { Post, Profile } from '@prisma/client';

type PostWithAuthor = Post & {
  author: Profile;
};

interface PostCardProps {
  post: PostWithAuthor;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.slug}`}>
      <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out group">
        <div className="relative w-full h-56">
          <Image
            src={post.featuredImage}
            alt={`Gambar untuk ${post.title}`}
            fill
            style={{ objectFit: 'cover' }}
            className="group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
            {post.title}
          </h2>
          <p className="text-gray-400">
            oleh {post.author?.fullName || 'Penulis Misterius'}
          </p>
        </div>
      </div>
    </Link>
  );
}