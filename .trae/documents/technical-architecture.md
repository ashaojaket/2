# 燕云十六声表白网页 - 技术架构文档

## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A[React 应用]
        B[Canvas 粒子系统]
        C[CSS3 动画引擎]
    end
    
    subgraph "数据层"
        D[LocalStorage]
        E[SessionStorage]
    end
    
    subgraph "通信层"
        F[BroadcastChannel API]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript + Vite
- **样式方案**：Tailwind CSS@3 + CSS Modules + CSS Variables
- **动画库**：Framer Motion + 自定义 CSS 动画
- **粒子系统**：Canvas API + requestAnimationFrame
- **状态管理**：React Context + useReducer
- **实时通信**：BroadcastChannel API（同浏览器多标签页通信）
- **数据存储**：LocalStorage（持久化）+ SessionStorage（会话数据）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 表白主页 - 编辑表白内容、生成邀请链接 |
| `/accept/:id` | 回应页面 - 展示表白内容、互动按钮、消息发送 |

## 4. 核心模块设计

### 4.1 粒子系统模块

```typescript
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  type: 'sakura' | 'light' | 'firefly';
  rotation: number;
  rotationSpeed: number;
}

interface ParticleSystemConfig {
  particleCount: number;
  spawnRate: number;
  gravity: number;
  wind: number;
  colors: string[];
}
```

### 4.2 消息通信模块

```typescript
interface Message {
  id: string;
  type: 'proposal' | 'response' | 'notification';
  content: string;
  timestamp: number;
  senderId: string;
  receiverId?: string;
}

interface ProposalData {
  id: string;
  content: string;
  createdAt: number;
  status: 'pending' | 'accepted' | 'rejected';
  response?: string;
}
```

### 4.3 动画配置模块

```typescript
interface AnimationConfig {
  duration: number;
  easing: string;
  delay?: number;
  iterations?: number;
}

interface ScrollAnimation {
  element: HTMLElement;
  animation: AnimationConfig;
  trigger: 'scroll' | 'click' | 'hover' | 'load';
}
```

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    PROPOSAL ||--o{ MESSAGE : contains
    PROPOSAL {
        string id PK
        string content
        number createdAt
        string status
        string responseMessage
    }
    MESSAGE {
        string id PK
        string proposalId FK
        string type
        string content
        number timestamp
    }
```

### 5.2 LocalStorage 数据结构

```typescript
interface StorageSchema {
  proposals: ProposalData[];
  messages: Message[];
  settings: {
    soundEnabled: boolean;
    particleDensity: 'low' | 'medium' | 'high';
  };
}
```

## 6. 性能优化策略

### 6.1 动画性能

- 使用 `will-change` 提示浏览器优化
- 采用 `transform` 和 `opacity` 实现动画
- 粒子数量动态调整，低端设备降级
- 使用 `requestAnimationFrame` 替代 `setInterval`

### 6.2 渲染优化

- 虚拟化粒子渲染，超出视口不绘制
- 使用 Canvas 离屏渲染
- 图片懒加载和预加载策略
- CSS 动画使用 GPU 加速

### 6.3 代码分割

- 路由级别代码分割
- 粒子系统按需加载
- 动画库按需引入

## 7. 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- 移动端 iOS Safari 14+, Chrome Android 90+

## 8. 项目结构

```
src/
├── components/
│   ├── particles/          # 粒子系统组件
│   │   ├── Sakura.tsx      # 樱花粒子
│   │   ├── LightOrb.tsx    # 光点粒子
│   │   └── Firefly.tsx     # 萤火虫粒子
│   ├── animations/         # 动画组件
│   │   ├── InkSpread.tsx   # 水墨晕染
│   │   └── ScrollReveal.tsx
│   ├── ui/                 # UI 组件
│   │   ├── ScrollCard.tsx  # 卷轴卡片
│   │   ├── InkButton.tsx   # 水墨按钮
│   │   └── Notification.tsx
│   └── scenes/             # 场景组件
│       └── WuxiaBackground.tsx
├── hooks/
│   ├── useParticles.ts     # 粒子系统 Hook
│   ├── useBroadcast.ts     # 广播通信 Hook
│   └── useAnimation.ts     # 动画 Hook
├── contexts/
│   └── ProposalContext.tsx # 表白状态管理
├── utils/
│   ├── canvas.ts           # Canvas 工具函数
│   ├── animation.ts        # 动画工具函数
│   └── storage.ts          # 存储工具函数
├── styles/
│   ├── variables.css       # CSS 变量
│   └── animations.css      # 全局动画
└── types/
    └── index.ts            # TypeScript 类型定义
```
