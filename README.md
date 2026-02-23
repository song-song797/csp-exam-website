# CCF CSP 认证历次真题库

这是一个基于 Vue 3 + Vite 构建的静态网站，用于免费提供历年 CCF CSP 认证真题的浏览、搜索、筛选和下载功能。

## 本地开发指南

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 构建生产版本
npm run build
```

## GitHub Pages 部署指南

本项目已经配置了 GitHub Actions 工作流，可以实现全自动部署到 GitHub Pages。请按照以下步骤操作：

1. **创建 GitHub 仓库**
   - 登录你的 GitHub 账号
   - 点击右上角 `+` 号 -> `New repository`
   - 仓库名称填写为 `csp-exam-website` (这与 `vite.config.js` 中的 base 路径一致)
   - 设为 Public 仓库，点击 `Create repository`

2. **将本地代码推送到 GitHub**
   打开终端，在项目根目录（`csp-exam-website`）下执行：
   ```bash
   git init
   git add .
   git commit -m "init: CCF CSP 历届真题项目初始化"
   git branch -M main
   # 替换下面的 [你的用户名] 为你的 GitHub 用户名
   git remote add origin https://github.com/[你的用户名]/csp-exam-website.git
   git push -u origin main
   ```

3. **设置 GitHub Pages (重要！)**
   - 在你的 GitHub 仓库页面，点击顶部的 `Settings` (设置) 选项卡
   - 在左侧侧边栏中找到 `Pages`
   - 在 `Build and deployment` 部分的 `Source` 下拉菜单中，选择 `GitHub Actions`
   
此时，你会看到页面上方显示一个提示，表明应用正在部署。回到 `Actions` 面板可以查看部署进度。进度完成后，在 `Settings -> Pages` 里就能看到公网访问的 URL 啦！
