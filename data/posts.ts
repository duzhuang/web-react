import { BlogPost } from '@/types/blog';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Next.js 14 新特性深度解析',
    slug: 'nextjs-14-new-features',
    excerpt: '探索 Next.js 14 的最新功能，包括 App Router 的优化、性能提升和开发体验改进。',
    content: `# Next.js 14 新特性深度解析

Next.js 14 带来了许多令人兴奋的新功能，让我们一起来探索这些改进。

## App Router 的成熟

App Router 在 Next.js 14 中变得更加稳定和强大。新的文件系统路由提供了更好的开发体验。

### 服务端组件

服务端组件现在支持更复杂的逻辑，包括：

- 数据获取的优化
- 缓存策略的改进
- 更好的错误处理

\`\`\`tsx
// 示例：服务端组件
export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  return <article>{/* 渲染文章内容 */}</article>;
}
\`\`\`

## 性能优化

Next.js 14 在性能方面也有显著提升：

- 更快的构建时间
- 改进的代码分割
- 更好的缓存机制

## 总结

Next.js 14 为开发者提供了更好的工具和性能，是构建现代 Web 应用的绝佳选择。`,
    author: {
      name: '张三',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: '2024-01-15',
    readingTime: 5,
    tags: ['Next.js', 'React', '前端'],
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop'
  },
  {
    id: '2',
    title: 'TypeScript 最佳实践指南',
    slug: 'typescript-best-practices',
    excerpt: '学习 TypeScript 在企业级项目中的最佳实践，包括类型定义、错误处理和代码组织。',
    content: `# TypeScript 最佳实践指南

TypeScript 已经成为现代前端开发的标配，掌握最佳实践至关重要。

## 类型定义

### 接口 vs 类型别名

- 使用接口定义对象形状
- 使用类型别名定义联合类型或复杂类型

\`\`\`ts
// 接口
export interface User {
  id: string;
  name: string;
  email: string;
}

// 类型别名
export type Status = 'pending' | 'success' | 'error';
\`\`\`

## 错误处理

使用 Result 模式处理异步操作：

\`\`\`ts
export type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };
\`\`\`

## 总结

遵循这些最佳实践可以让你的 TypeScript 代码更加健壮和可维护。`,
    author: {
      name: '李四',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: '2024-01-10',
    readingTime: 8,
    tags: ['TypeScript', '编程', '最佳实践'],
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop'
  },
  {
    id: '3',
    title: 'Tailwind CSS 响应式设计技巧',
    slug: 'tailwind-responsive-design',
    excerpt: '掌握 Tailwind CSS 的响应式设计技巧，创建适配各种设备的现代化界面。',
    content: `# Tailwind CSS 响应式设计技巧

Tailwind CSS 提供了强大的响应式设计工具，让我们来看看如何充分利用它们。

## 断点系统

Tailwind 使用移动优先的断点系统：

- \`sm\`: 640px
- \`md\`: 768px  
- \`lg\`: 1024px
- \`xl\`: 1280px
- \`2xl\`: 1536px

## 实用技巧

### 1. 容器查询

使用容器查询实现组件级别的响应式：

\`\`\`html
<div class="@container">
  <div class="@lg:flex">
    <!-- 内容 -->
  </div>
</div>
\`\`\`

### 2. 条件类名

使用条件渲染实现复杂的响应式逻辑：

\`\`\`tsx
function ResponsiveComponent({ isMobile }: { isMobile: boolean }) {
  return (
    <div className={cn(
      'p-4',
      isMobile ? 'flex-col' : 'flex-row'
    )}>
      {/* 内容 */}
    </div>
  );
}
\`\`\`

## 总结

掌握这些技巧可以让你创建出更加灵活和响应式的界面。`,
    author: {
      name: '王五',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: '2024-01-05',
    readingTime: 6,
    tags: ['Tailwind CSS', 'CSS', '响应式设计'],
    image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800&h=400&fit=crop'
  }
];

export const blogMetadata = {
  title: '技术博客',
  description: '分享前端开发、TypeScript、Next.js 等技术内容',
  author: '技术团队',
  socialLinks: {
    github: 'https://github.com',
    twitter: 'https://twitter.com',
    linkedin: 'https://linkedin.com'
  }
};