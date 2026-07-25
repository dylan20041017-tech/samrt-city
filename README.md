# 华中农业大学地理信息科学校企合作实习——智慧城市-武汉

基于 Vue 3 + Vite + Mapbox GL + AntV L7 构建的智慧城市可视化大屏项目，聚焦武汉市地理信息与城市数据的 3D 交互展示。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3 (Composition API) |
| 构建 | Vite 4 |
| 地图 | Mapbox GL JS 2.x |
| 地理可视化 | AntV L7 2.x |
| 图表 | AntV G2 / G2Plot (@opd/g2plot-vue) |
| UI 组件 | Element Plus |
| 3D 渲染 | Three.js |
| 模拟数据 | json-server + mockjs |
| 路由 | Vue Router 4 |
| HTTP | Axios |

## 功能模块

### 控制台 (`/plot`)
左右两侧数据卡片面板，展示武汉各区统计数据：
- 武汉各区出行人口统计（柱状图）
- 武汉各区实时公交在线表（玫瑰图）
- 武汉三镇人口统计（饼图）
- 三甲医院资源（门诊 / 床位 / 医院数量）
- 高校学生统计

### 城市建筑 (`/city`)
- 武汉建筑 3D 拉伸多边形，按高度着色（>100m 显示）
- 道路网络动画流线，按道路类型分色（高速 / 主干道 / 次干道等 20+ 种）
- 相机飞入武汉视角（倾斜 3D 透视）

### 航线图 (`/fly`)
- 飞行终点（带闪动动画的圆点）
- 飞行路径（弧线 + 虚线 + 飞机图标纹理动画）
- 全球墨卡托投影视角

### 桥梁 (`/bridge`)
- 武汉桥梁 arc3d 弧形线渲染
- 点击桥梁弹出 Popup 显示详细信息

### 地球自转 (`/rotate`)
- 地图自动旋转效果

### 地图控件
- 全屏、比例尺、鼠标经纬度显示
- 地图主题切换（暗色 / 卫星 / 导航 / 标准）
- 自定义 Logo
- Mapbox 导航控件（缩放 / 指北针）

## 项目结构

```
src/
├── api/                    # API 层
│   ├── request.js          # Axios 封装
│   ├── eventMitter.js      # 事件总线
│   └── module/             # 接口模块
│       ├── flyEnd.js       # 飞行终点
│       ├── flyPath.js      # 飞行路径
│       ├── wuhanBridge.js  # 武汉桥梁
│       ├── wuhanBuiding.js # 武汉建筑
│       ├── wuhanRoads.js   # 武汉道路
│       └── wuhanEvent.js   # 武汉事件
├── assets/                 # 静态资源
│   ├── icons/              # 图标
│   ├── images/             # 背景图
│   ├── themes/             # 地图主题缩略图
│   └── iconfont/           # 图标字体
├── components/             # 公共组件
│   ├── top.vue             # 顶部标题栏
│   ├── bottom.vue          # 底部导航栏
│   └── card.vue            # 卡片容器（插槽组件）
├── data/                   # 前端数据 hooks
│   ├── bus.js              # 公交数据
│   ├── cityPeople.js       # 城市人口数据
│   └── people.js           # 出行人口数据
├── hook/                   # 自定义 hooks
│   ├── useAsync.js         # 异步请求封装
│   └── useControl.js       # 地图控件初始化
├── router/                 # 路由配置
├── views/                  # 页面视图
│   ├── plot.vue            # 控制台
│   ├── city.vue            # 城市建筑
│   ├── fly.vue             # 航线图
│   ├── bridge.vue          # 桥梁
│   ├── rotate.vue          # 地球自转
│   ├── measure.vue         # 测量
│   └── search.vue          # 查询
├── App.vue                 # 根组件
└── main.js                 # 入口
```

## 快速开始

### 环境要求

- Node.js >= 16
- Mapbox Access Token（[免费注册](https://account.mapbox.com/)获取 `pk.` 开头的公钥）

### 安装运行

```bash
# 安装依赖
npm install

# 配置 Mapbox Token
cp .env.example .env
# 编辑 .env，填入你的 Mapbox 公钥

# 启动后端数据服务（端口 8080）
npx json-server mock.js --port 8080

# 启动前端开发服务（端口 5173）
npm run dev
```

访问 `http://localhost:5173` 即可看到效果。

### 生产构建

```bash
npm run build
```

构建产物在 `dist/` 目录。

## 数据说明

项目使用 json-server 提供模拟 REST API，数据存储在 `GIS_DATA/` 目录：

| 端点 | 内容 |
|------|------|
| `/fly_end` | 飞行终点坐标 |
| `/fly_path` | 飞行路径 |
| `/Wuhan_bridge` | 武汉桥梁 GeoJSON |
| `/Wuhan_Buildings` | 武汉建筑 GeoJSON（~100MB，Git LFS） |
| `/Wuhan_roads` | 武汉道路 GeoJSON |
| `/Wuhan_events` | 武汉事件数据 |

## 许可证

中地数码
