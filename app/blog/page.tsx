import PostList from '@/components/Blog/PostList';
import { blogPosts } from '@/data/posts';

export const metadata = {
  title: '博客文章',
  description: '浏览所有技术博客文章，涵盖前端开发、TypeScript、Next.js 等内容',
};

export default function BlogPage() {
  return (
    <PostList 
      posts={blogPosts} 
      title="所有文章"
      showDescription={true}
    />
  );
}