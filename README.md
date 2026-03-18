# 🍜 去哪吃 — 大学城 AI 美食推荐助手

> 基于 AI 的校园美食推荐 Web App，通过自然语言对话帮助大学生快速决定「今天吃什么」。

## 功能亮点

- **AI 智能推荐** — 结合用户口味偏好、消费习惯、位置距离，千人千面地推荐餐厅
- **自然语言对话** — 像和朋友聊天一样说出需求（"想吃辣的，15 块以内"），AI 即时推荐
- **食评接力 & 热榜** — UGC 社区玩法，每周话题投票，发现被低估的宝藏店铺
- **饭搭子拼桌** — 发起 / 加入拼饭，解决一个人不好意思点大份的问题
- **个人画像** — 自动生成口味标签、消费分析、打卡足迹，越用越懂你

## 技术栈

| 层 | 技术 |
|---|------|
| 前端框架 | React 19 + TypeScript |
| 构建工具 | Vite 8 |
| 样式方案 | Tailwind CSS 4 |
| 路由 | React Router 7 |
| 图表 | Recharts |
| AI 模型 | Gemini 2.5 Flash (Google Generative AI) |
| 后端 | Express / Vercel Serverless Functions |

## 页面预览

| 页面 | 说明 |
|------|------|
| `/` | 首页 — AI 推荐卡片 + 快捷标签 + 自然语言输入 |
| `/chat` | AI 对话 — 多轮对话推荐餐厅，支持卡片展示 |
| `/discover` | 发现 — 食评接力、热榜、附近、活动四大板块 |
| `/buddy` | 饭搭子 — 浏览 / 发起拼饭邀请 |
| `/profile` | 我的 — 口味画像、消费统计、打卡记录、好友列表 |
| `/restaurant/:id` | 餐厅详情 — 菜品、评分、评价、距离信息 |

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/Judyzj/food-share.git
cd food-share

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env，填入你的 Gemini API Key

# 启动开发服务器
npm run dev
```

## 项目结构

```
src/
├── pages/           # 页面组件
│   ├── HomePage.tsx        # 首页 & AI 推荐
│   ├── ChatPage.tsx        # AI 对话
│   ├── DiscoverPage.tsx    # 社区发现
│   ├── BuddyPage.tsx       # 饭搭子
│   ├── ProfilePage.tsx     # 个人中心
│   └── RestaurantPage.tsx  # 餐厅详情
├── components/      # 通用组件
├── lib/             # 工具函数 & 状态管理
├── data/            # 模拟数据 & 类型定义
└── assets/          # 静态资源

api/                 # Vercel Serverless Functions
server/              # Express 开发服务器
```

## License

MIT
