# 🔧 构建 NPM 包 - 必读！

## ❗ 当前问题

错误提示：找不到 `miniprogram-recycle-view` 组件

**原因**：npm 包已安装，但还没有构建。小程序需要构建后的 npm 包才能使用。

## ✅ 解决方案（3步）

### 第一步：打开微信开发者工具

确保您已经在微信开发者工具中打开了这个项目：
```
/Users/hugozhong/WeChatProjects/recycler-view-test
```

### 第二步：构建 npm

有两种方法，任选其一：

#### 方法 A：通过菜单栏（推荐）

1. 点击顶部菜单栏：**工具** → **构建 npm**
2. 等待构建完成（通常几秒钟）
3. 构建成功后会显示：
   ```
   构建成功
   miniprogram-recycle-view@0.1.5
   ```

#### 方法 B：通过项目详情

1. 点击右上角的 **详情** 按钮
2. 在 **本地设置** 标签页
3. 勾选 **使用 npm 模块**
4. 点击 **工具** → **构建 npm**

### 第三步：验证构建结果

构建成功后，您会看到：
- 在 `miniprogram/` 目录下出现 `miniprogram_npm/` 文件夹
- 文件夹内包含 `miniprogram-recycle-view/` 目录

验证命令（可选）：
```bash
ls -la miniprogram/miniprogram_npm/
```

## 📋 完整检查清单

在微信开发者工具中，请确保：

- [ ] 已打开正确的项目目录
- [ ] 点击了 **工具** → **构建 npm**
- [ ] 构建成功（无错误提示）
- [ ] **详情** → **本地设置** → 勾选了 **使用 npm 模块**
- [ ] **详情** → **项目配置** → 基础库版本 >= 2.32.3
- [ ] 点击 **编译** 按钮重新编译项目

## 🎯 构建完成后

重新编译项目，您应该能看到：
- ✅ 动态列表页面正常显示
- ✅ 500 条模拟动态数据
- ✅ 可以流畅滚动
- ✅ 无错误提示

## ⚠️ 如果仍然报错

### 问题 1：构建 npm 按钮是灰色的

**解决方案**：
1. 确保项目根目录有 `package.json` 文件
2. 确保 `node_modules` 文件夹存在
3. 关闭并重新打开微信开发者工具

### 问题 2：构建失败

**解决方案**：
```bash
# 在项目根目录执行
cd /Users/hugozhong/WeChatProjects/recycler-view-test
rm -rf node_modules package-lock.json
npm install
# 然后在开发者工具中重新构建 npm
```

### 问题 3：构建成功但仍然报错

**解决方案**：
1. 清除缓存：**项目** → **清除缓存** → **清除所有缓存**
2. 重启微信开发者工具
3. 重新构建 npm
4. 重新编译项目

## 📸 构建成功的标志

构建成功后，您的项目结构应该是这样的：

```
recycler-view-test/
├── miniprogram/
│   ├── miniprogram_npm/        ← 这个文件夹会被创建
│   │   └── miniprogram-recycle-view/
│   │       ├── index.js
│   │       ├── index.wxml
│   │       ├── index.wxss
│   │       ├── recycle-item/
│   │       └── ...
│   ├── pages/
│   ├── components/
│   └── ...
├── node_modules/
└── package.json
```

## 🚀 下一步

构建完成后：
1. 点击 **编译** 按钮（或按 Cmd+B / Ctrl+B）
2. 项目会自动打开 feed 页面
3. 您会看到漂亮的动态列表！

---

**如果还有问题，请检查：**
- 微信开发者工具版本是否为最新稳定版
- 是否在正确的项目目录下
- Console 中是否有其他错误信息

