# 日积 - 学习打卡日历

> 记录每一步成长，收藏每一句智慧

基于 PRD 与 TECH_DESIGN 实现的 V1.0 版本，豆绿色主题、界面简洁，支持移动端适配。

## 功能

- **日历视图**：GitHub 风格学习热力图，颜色深浅反映当日学习投入
- **每日记录**：学习时长、内容、完成度、心情、笔记
- **哲思卡**：每日名言，可收藏至「我的哲思录」
- **统计**：总时长、近 30 天、连续打卡、领域分布
- **提醒**：晨间规划 / 晚间复盘（需授权浏览器通知）

## 启动

```bash
npm install
npm run dev
```

访问 http://localhost:3000

## 构建

```bash
npm run build
```

产出在 `dist/` 目录。

## 部署与手机端

详见 [DEPLOY.md](./DEPLOY.md)：

- 部署到 GitHub Pages：https://Merry-Q.github.io/riji-study-calendar/
- 手机端：在浏览器中打开上述地址，选择「添加到主屏幕」即可像 App 一样使用
