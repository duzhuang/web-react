import Image from 'next/image';

export const metadata = {
  title: '关于我们',
  description: '了解我们的技术博客团队和使命',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">关于我们</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          我们是一群热爱技术的开发者，致力于分享前端开发的最佳实践和最新技术。
        </p>
      </div>

      {/* Mission Section */}
      <section className="mb-12">
        <div className="bg-primary-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">我们的使命</h2>
          <div className="prose prose-lg text-gray-700">
            <p>
              我们的目标是创建一个高质量的技术内容平台，帮助开发者：
            </p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>掌握现代前端开发技术栈</li>
              <li>学习最佳实践和设计模式</li>
              <li>了解最新的技术趋势和工具</li>
              <li>提升代码质量和开发效率</li>
              <li>构建可维护和可扩展的应用程序</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">技术栈</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'React', color: 'bg-blue-100 text-blue-800' },
            { name: 'Next.js', color: 'bg-gray-100 text-gray-800' },
            { name: 'TypeScript', color: 'bg-blue-100 text-blue-800' },
            { name: 'Tailwind CSS', color: 'bg-cyan-100 text-cyan-800' },
            { name: 'Node.js', color: 'bg-green-100 text-green-800' },
            { name: 'Vue.js', color: 'bg-green-100 text-green-800' },
            { name: 'GraphQL', color: 'bg-pink-100 text-pink-800' },
            { name: 'Docker', color: 'bg-blue-100 text-blue-800' },
          ].map((tech) => (
            <div
              key={tech.name}
              className={`${tech.color} rounded-lg p-4 text-center font-medium`}
            >
              {tech.name}
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">团队成员</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              name: '张三',
              role: '前端架构师',
              bio: '专注于 React 生态系统和性能优化，拥有 5 年前端开发经验。',
              avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
            },
            {
              name: '李四',
              role: '全栈工程师',
              bio: '擅长 TypeScript 和 Node.js，热衷于开源项目和代码质量。',
              avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
            },
            {
              name: '王五',
              role: 'UI/UX 设计师',
              bio: '专注于用户体验设计和前端交互，追求极致的用户界面。',
              avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
            },
            {
              name: '赵六',
              role: '技术作家',
              bio: '擅长将复杂的技术概念转化为易于理解的内容。',
              avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
            },
          ].map((member) => (
            <div key={member.name} className="card p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-primary-600">{member.role}</p>
                </div>
              </div>
              <p className="text-gray-600">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="mt-12 text-center">
        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">联系我们</h2>
          <p className="text-gray-600 mb-6">
            如果您有任何问题、建议或合作意向，欢迎通过以下方式联系我们
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="mailto:contact@example.com"
              className="btn-primary"
            >
              发送邮件
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}