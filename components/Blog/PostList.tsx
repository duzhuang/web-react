import { BlogPost } from '@/types/blog';
import PostCard from './PostCard';

interface PostListProps {
  posts: BlogPost[];
  title?: string;
  showDescription?: boolean;
}

export default function PostList({ posts, title, showDescription = true }: PostListProps) {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || showDescription) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
            )}
            {showDescription && (
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                探索最新的技术文章和教程，提升你的开发技能。
              </p>
            )}
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        
        {posts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">暂无文章</p>
          </div>
        )}
      </div>
    </section>
  );
}