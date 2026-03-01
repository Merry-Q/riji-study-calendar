# 部署说明

## 在线访问地址

部署完成后可访问：**https://Merry-Q.github.io/riji-study-calendar/**

## 部署到 GitHub

### 1. 在 GitHub 创建仓库

1. 打开 https://github.com/new
2. **Repository name** 填写：`riji-study-calendar`（必须与此名称一致）
3. 选择 **Public**
4. 不要勾选 "Add a README file"
5. 点击 **Create repository**

### 2. 启用 GitHub Pages

1. 进入仓库 → **Settings** → **Pages**
2. **Build and deployment**
   - Source 选择 **GitHub Actions**
3. 保存

### 3. 推送代码

在项目目录下执行（PowerShell 或 Git Bash）：

```bash
git init
git add .
git commit -m "日积学习打卡日历 v1.0"
git branch -M main
git remote add origin https://github.com/Merry-Q/riji-study-calendar.git
git push -u origin main
```

### 4. 等待部署

- 推送后，GitHub Actions 会自动构建并部署
- 在仓库 **Actions** 页面可查看进度
- 完成后再访问：https://Merry-Q.github.io/riji-study-calendar/

---

## 手机端使用（PWA 添加到主屏幕）

1. 在手机浏览器（推荐 Chrome 或 Safari）打开：**https://Merry-Q.github.io/riji-study-calendar/**
2. 根据系统提示操作：
   - **iOS Safari**：点击底部分享按钮 →「添加到主屏幕」
   - **Android Chrome**：地址栏旁的「安装应用」或菜单「添加到主屏幕」
3. 主屏幕会出现「日积」图标，点击即可像 App 一样打开
