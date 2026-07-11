# 吃完了超无聊的小助手

这是一个静态前端原型，可直接部署到 GitHub Pages。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个仓库，例如 `video-script-assistant`。
2. 把本文件夹里的所有文件上传到仓库根目录：
   - `index.html`
   - `styles.css`
   - `script.js`
   - `.nojekyll`
   - `README.md`
3. 进入仓库 `Settings` → `Pages`。
4. 在 `Build and deployment` 中选择：
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. 保存后等待 1-2 分钟，即可得到 GitHub Pages 访问链接。

## 当前版本

1.1 原型：

- 支持视频链接输入
- 支持上传视频预览
- 支持模拟脚本拆解
- 支持导出 Word
- 支持领域模板：探店、美食、产品种草、口播知识、房产介绍
- 支持上传素材并生成 9:16 竖屏纯剪辑草稿方案
