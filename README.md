# Next.js 技术博客

一个现代化的技术博客项目，使用 Next.js 14、TypeScript 和 Tailwind CSS 构建。

## ✨ 特性

- 🚀 **Next.js 14** - 使用最新的 App Router
- 💻 **TypeScript** - 类型安全的开发体验
- 🎨 **Tailwind CSS** - 实用优先的 CSS 框架
- 📱 **响应式设计** - 移动端友好的界面
- 🔍 **SEO 优化** - 完整的元标签和 Open Graph 支持
- 🖼️ **图片优化** - Next.js Image 组件自动优化
- ⚡ **性能优化** - 代码分割和静态生成
- ♿ **无障碍功能** - 支持屏幕阅读器和键盘导航

## 🚀 快速开始

### 环境要求

- Node.js 18.17 或更高版本
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
npm start
```

## 📁 项目结构

```
web-react/
├── app/                    # App Router 目录
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局组件
│   ├── page.tsx           # 首页
│   ├── about/             # 关于页面
│   └── blog/              # 博客相关页面
│       ├── page.tsx      # 博客列表
│       └── [slug]/        # 动态路由
│           └── page.tsx   # 文章详情
├── components/            # React 组件
│   ├── Layout/            # 布局组件
│   │   ├── Header.tsx    # 头部导航
│   │   └── Footer.tsx    # 页脚
│   └── Blog/              # 博客组件
│       ├── PostCard.tsx  # 文章卡片
│       ├── PostList.tsx  # 文章列表
│       └── PostContent.tsx # 文章内容
├── data/                  # 静态数据
│   └── posts.ts           # 博客文章数据
├── types/                 # TypeScript 类型定义
│   └── blog.ts            # 博客相关类型
├── public/               # 静态资源
└── 配置文件...
```

## 🎯 核心功能

### 博客系统

- **文章列表** - 网格布局展示所有文章
- **文章详情** - 完整的阅读体验，支持代码高亮
- **文章元数据** - 作者、发布时间、阅读时长、标签
- **响应式图片** - 自动优化和懒加载

### 页面功能

- **首页** - 英雄区域 + 精选文章展示
- **博客页** - 完整的文章列表
- **关于页** - 团队介绍和技术栈展示
- **导航系统** - 响应式头部导航

### 技术特性

- **TypeScript** - 完整的类型定义
- **Tailwind CSS** - 原子化 CSS 类名
- **Next.js Image** - 自动图片优化
- **SEO 优化** - 完整的元标签配置
- **无障碍功能** - ARIA 标签和键盘导航

## 🛠️ 技术栈

### 前端框架
- **Next.js 14** - React 全栈框架
- **React 18** - 用户界面库
- **TypeScript** - JavaScript 超集

### 样式系统
- **Tailwind CSS** - 实用优先的 CSS 框架
- **PostCSS** - CSS 处理工具
- **Autoprefixer** - 浏览器前缀自动添加

### 开发工具
- **ESLint** - 代码质量检查
- **热重载** - 开发时自动刷新

## 📝 自定义配置

### 修改博客信息

编辑 `data/posts.ts` 文件：

```typescript
export const blogMetadata = {
  title: '你的博客名称',
  description: '博客描述',
  author: '作者名称',
  socialLinks: {
    github: '你的 GitHub',
    twitter: '你的 Twitter',
    linkedin: '你的 LinkedIn'
  }
};
```

### 添加新文章

在 `data/posts.ts` 中的 `blogPosts` 数组添加新文章：

```typescript
{
  id: '4',
  title: '新文章标题',
  slug: 'new-article-slug',
  excerpt: '文章摘要',
  content: '文章内容...',
  author: {
    name: '作者名',
    avatar: '头像 URL'
  },
  publishedAt: '2024-01-20',
  readingTime: 5,
  tags: ['标签1', '标签2'],
  image: '封面图片 URL'
}
```

### 自定义样式

修改 `tailwind.config.js` 自定义主题：

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          500: '#你的主色',
          600: '#你的深色',
        }
      }
    }
  }
}
```

## 🚀 部署

### Vercel（推荐）

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 自动部署，支持预览环境

### 其他平台

- **Netlify** - 静态站点托管
- **Railway** - 全栈应用部署
- **自有服务器** - 使用 `npm run build` 构建

## 🧪 开发指南

### 添加新页面

1. 在 `app/` 目录创建新文件夹
2. 添加 `page.tsx` 文件
3. 导出页面组件和元数据

### 创建新组件

1. 在 `components/` 目录创建组件文件
2. 使用 TypeScript 定义 Props 接口
3. 遵循现有的组件模式

### 样式规范

- 使用 Tailwind CSS 类名
- 遵循移动优先的设计原则
- 保持一致的间距和颜色系统

## 📊 性能优化

### 已实现的优化

- ✅ **代码分割** - 自动路由级代码分割
- ✅ **图片优化** - WebP 格式和尺寸优化
- ✅ **静态生成** - 博客文章预渲染
- ✅ **字体优化** - 本地字体和子集化
- ✅ **缓存策略** - 浏览器缓存配置

### 进一步优化建议

- 🔄 **增量静态再生** - 动态内容更新
- 📦 **包分析** - 使用 `@next/bundle-analyzer`
- 🖼️ **图片 CDN** - 使用专业图片 CDN
- 🔍 **核心网页指标** - 持续监控优化

## 🤝 贡献指南

1. Fork 本项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

- [Next.js](https://nextjs.org/) - 优秀的 React 框架
- [Tailwind CSS](https://tailwindcss.com/) - 实用的 CSS 框架
- [Unsplash](https://unsplash.com/) - 高质量的免费图片
- [React](https://reactjs.org/) - 声明式 UI 库

## 📞 联系方式

- 项目主页: [[GitHub Repository](https://github.com/duzhuang/web-react.git)]
- 问题反馈: [[GitHub Issues](https://github.com/duzhuang/web-react/issues)]
- 邮箱: 1148299682@qq.com

---

⭐ 如果这个项目对你有帮助，请给个 Star！