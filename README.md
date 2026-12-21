# Wangspace — Academic Website

此文件包为已设计完成的 Wangspace 学术主页静态网站工程，适合 GitHub Pages 原样托管。无需数据库、后端服务器或额外构建步骤。

## 首次部署

1. 在 GitHub 创建公开仓库，名称为 `您的GitHub用户名.github.io`。
2. 将 ZIP 解压后的所有文件（包括隐藏文件 `.nojekyll`）放入本地 Git 仓库的根目录，使 `index.html` 位于仓库根目录。
3. 使用 VS Code 打开文件夹，提交并推送到 GitHub 的 `main` 分支。
4. 在 GitHub 仓库 Settings → Pages，选择 Deploy from a branch；分支 main，目录 /(root)，保存。
5. 等待 Pages 部署完成，然后打开 `https://您的GitHub用户名.github.io`。

## 本地预览

在 VS Code 终端、工程根目录运行：

```sh
python3 -m http.server 8000
```

浏览器访问 http://localhost:8000/ 。按 Ctrl+C 停止服务器。

## 后续维护

- index.html：个人简介、教育及任职、首页结构、联系方式。
- publications.js：发表论文、工作论文和书籍。
- app.js：基金项目、研究方向、论文筛选与页面交互。
- style.css：字体、间距、配色及响应式布局。
- fonts/：字体文件及许可证。
- 图片文件：主题图、个人照片和校园照片。

每次更新建议先本地预览，确认无误后 commit 和 push；GitHub Pages 会重新发布。
原网站中的学术资料与图片保持原样；上传前请自行确认所有内容均适合公开发布。
