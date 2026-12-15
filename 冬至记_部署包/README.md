# 冬至记 · 冬至节气文化导览

一个纯静态的冬至节气文化网站，共 5 个内容页面：首页、节俗源流、冬至民俗、节令食俗、留言交流。无需构建工具和服务器，上传到 GitHub Pages 即可访问。

## 页面与功能

| 页面 | 文件 | 内容与交互 |
| --- | --- | --- |
| 首页 | `index.html` | 轮播图、节日导览、冬至图集、节日抽奖、注册登记 |
| 节俗源流 | `origin.html` | 名称由来、起源三说、历代节期对照表、冬至三候、文献与图像 |
| 冬至民俗 | `customs.html` | 六项民俗、非遗名录标签切换、九九消寒、冬至谜语（可展开谜底）、掠影图集 |
| 节令食俗 | `food.html` | 饺子与汤圆对比、饺子名称来历、各地风味、其他节令食 |
| 留言交流 | `message.html` | 发布评论、逐条删除评论 |
| 404 页 | `404.html` | 访问不存在的路径时由 GitHub Pages 自动显示，可返回首页 |

## 目录结构

```text
冬至记_部署包/
├── index.html            # 网站首页（必须在根目录）
├── origin.html
├── customs.html
├── food.html
├── message.html
├── 404.html              # 自定义 404 页面
├── favicon.svg           # 浏览器标签页图标
├── robots.txt            # 允许搜索引擎收录
├── .nojekyll             # 告诉 GitHub Pages 不要用 Jekyll 处理，直接发布静态文件
├── README.md
└── assets/
    ├── css/style.css     # 全站样式
    ├── js/
    │   ├── main.js       # 轮播图、标签切换、谜语、页脚年份
    │   ├── draw.js       # 节日抽奖
    │   ├── validate.js   # 注册表单校验
    │   └── comment.js    # 评论发布与删除
    └── img/              # 18 张站点配图（相对路径引用）
```

> 注意：上传到 GitHub 时，要上传本文件夹**里面的内容**，保证 `index.html` 位于仓库根目录，不要多套一层 `冬至记_部署包/` 文件夹，否则首页会 404。

## 本地预览

直接双击 `index.html` 即可在浏览器打开。也可以在当前目录启动一个本地静态服务器：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000/`。

## 部署到 GitHub Pages（网页上传，最简单）

1. 登录 GitHub，点右上角 **+ → New repository** 新建仓库，例如命名为 `dongzhiji`，可见性选 **Public**，不用勾选 README。
2. 进入新建的仓库，点 **Add file → Upload files**。
3. 打开 `冬至记_部署包` 文件夹，按 `Ctrl+A` 全选里面的**全部文件和 `assets` 文件夹**，拖进上传区域。确认文件列表里能看到 `index.html`、`404.html`、`assets/` 等。
4. 下方点击 **Commit changes** 提交。
5. 进入仓库 **Settings → Pages**，在 **Build and deployment** 中：
   - **Source** 选 `Deploy from a branch`
   - **Branch** 选 `main`，目录选 `/ (root)`，点 **Save**
6. 等待 1～3 分钟刷新 Pages 页面，会显示站点地址：
   - 仓库名为 `dongzhiji`：`https://<你的GitHub用户名>.github.io/dongzhiji/`
   - 仓库名为 `<你的GitHub用户名>.github.io`：`https://<你的GitHub用户名>.github.io/`

## 部署到 GitHub Pages（Git 命令行）

```bash
cd 冬至记_部署包
git init
git add .
git commit -m "初始提交：冬至记静态网站"
git branch -M main
git remote add origin https://github.com/<你的GitHub用户名>/<仓库名>.git
git push -u origin main
```

推送完成后，同样到 **Settings → Pages** 选择 `main` 分支的 `/ (root)` 目录并保存。之后每次修改文件，`git add .`、`git commit`、`git push` 即可自动重新发布。

## 说明与注意事项

- **纯静态站点**：注册校验与评论都在浏览器本地完成，没有后端和数据库。评论刷新页面后会清空；注册通过后仅在新窗口显示结果，不会真正保存账号。抽奖只在前端随机抽取。
- **不要改动目录层级**：页面使用相对路径引用 `assets/css/style.css`、`assets/js/*.js`、`assets/img/*.jpg`，上传时请保持 `assets` 文件夹内部结构完整。
- **大小写敏感**：GitHub Pages 区分文件名大小写，新增或重命名文件时请保持全小写。
- **隐藏文件**：`.nojekyll` 是空文件，可避免 GitHub Pages 对静态文件做 Jekyll 处理；通过网页拖拽上传时如果被系统跳过也不影响本站运行。
- **自定义域名**：如果之后要绑定自己的域名，在仓库 **Settings → Pages → Custom domain** 填写域名，并在仓库根目录添加 GitHub 生成的 `CNAME` 文件；当前部署包没有预设域名，不需要 `CNAME`。
- **浏览器兼容**：页面使用 Flex、Grid 等现代 CSS，建议使用较新版本的 Chrome、Edge、Firefox 或 Safari 访问；页面按桌面端 1040px 宽度设计。
