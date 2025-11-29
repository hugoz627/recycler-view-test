# 微信小程序 Recycle-View 动态列表示例

这是一个使用 `miniprogram-recycle-view` 实现的高性能社交动态列表示例项目，展示了如何在微信小程序中实现不定高的虚拟列表。

## 功能特性

- ✅ **高性能虚拟列表**：使用 `miniprogram-recycle-view` 实现，支持 500+ 条数据流畅滚动
- ✅ **不定高 Item**：根据内容动态计算每个动态卡片的高度
- ✅ **多种内容类型**：
  - 纯文本动态
  - 文本 + 图片（支持 1-9 张图片，自适应网格布局）
  - 文本 + 视频
- ✅ **富交互体验**：
  - 点赞功能（带动画效果）
  - 评论功能（UI 展示）
  - 转发功能（UI 展示）
  - 下拉刷新
  - 上拉加载更多
  - 图片预览
- ✅ **真实的 UI 设计**：模仿主流社交媒体的视觉风格

## 项目结构

```
miniprogram/
├── pages/
│   └── feed/                 # 动态列表页面
│       ├── feed.wxml        # 页面结构
│       ├── feed.ts          # 页面逻辑
│       ├── feed.less        # 页面样式
│       └── feed.json        # 页面配置
├── components/
│   └── feed-item/           # 动态卡片组件
│       ├── feed-item.wxml   # 组件结构
│       ├── feed-item.ts     # 组件逻辑
│       ├── feed-item.less   # 组件样式
│       └── feed-item.json   # 组件配置
├── utils/
│   └── mock-data.ts         # 模拟数据生成工具
└── app.json                 # 小程序配置
```

## 技术实现

### 1. Recycle-View 配置

使用 `miniprogram-recycle-view` 实现虚拟列表，核心配置：

```typescript
this.ctx = createRecycleContext({
  id: 'recycleView',
  dataKey: 'recycleList',
  page: this,
  itemSize: this.getItemSize.bind(this)
});
```

### 2. 动态高度计算

根据内容类型、文本长度、图片/视频数量动态计算每个 item 的高度：

```typescript
getItemSize(item: FeedItem) {
  let height = 0;
  // 用户信息区 + 文本区 + 多媒体区 + 操作区
  // 根据实际内容累加高度
  return { width: 750, height };
}
```

### 3. 图片布局策略

- 1 张图片：单张大图显示（400rpx 高度）
- 2-4 张图片：2 列网格布局
- 5-9 张图片：3 列网格布局

### 4. 数据生成

生成 500+ 条模拟数据，包含：
- 50 个不同的用户昵称
- 50+ 种文本内容模板
- 随机的图片数量（0-9 张）
- 随机的互动数据（点赞、评论、转发数）
- 智能的时间显示（刚刚、X分钟前、X小时前、昨天、X天前、日期）

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 构建 npm

在微信开发者工具中：
1. 点击菜单栏：`工具` > `构建 npm`
2. 确保在项目设置中勾选"使用 npm 模块"

### 3. 运行项目

在微信开发者工具中打开项目即可预览

## 性能优化

1. **虚拟列表**：只渲染可视区域的 item，大幅减少 DOM 节点数量
2. **批量加载**：每次加载 50 条数据，避免一次性渲染过多内容
3. **图片懒加载**：使用小程序 image 组件的默认懒加载特性
4. **样式优化**：使用 CSS 动画代替 JS 动画，提升流畅度

## 注意事项

1. **miniprogram-recycle-view 版本**：使用 0.1.5 版本
2. **Skyline 渲染引擎**：已移除 Skyline 配置，使用传统的 WebView 渲染
3. **图片资源**：使用 placehold.co 占位图服务，实际项目中替换为真实图片
4. **基础库版本**：建议使用 2.32.3 或以上版本

## 扩展功能建议

- [ ] 实现真实的评论列表
- [ ] 实现视频播放功能
- [ ] 添加用户个人主页
- [ ] 实现搜索和筛选功能
- [ ] 添加话题标签功能
- [ ] 实现图片/视频上传
- [ ] 接入真实的后端 API

## 开发环境

- 微信开发者工具：最新稳定版
- 基础库版本：2.32.3
- Node.js：14.0+
- TypeScript：支持

## 许可证

MIT License

