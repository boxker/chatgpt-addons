# ChatGPT Addons · 会话夹

[![Extension acceptance](https://github.com/boxker/chatgpt-addons/actions/workflows/test.yml/badge.svg)](https://github.com/boxker/chatgpt-addons/actions/workflows/test.yml)

为桌面版 ChatGPT 增加本地分类，保留官方项目、搜索和最近对话。[设计与交互原型](docs/chatgpt-folders-design.html) 可单独下载体验。

## 安装

1. 下载 [main 分支 ZIP](https://github.com/boxker/chatgpt-addons/archive/refs/heads/main.zip)，解压并保留目录。
2. 在 Edge 打开 `edge://extensions`，Chrome 打开 `chrome://extensions`。开启开发人员模式，点击「加载解压缩的扩展」，选择含 manifest.json 的 **extension** 文件夹。也可以使用 Actions 成功运行生成的附件，直接加载附件解压后的目录。
3. 刷新已登录的 ChatGPT 网页，展开侧边栏。更新前先导出备份，再覆盖原目录，点扩展的重新加载并刷新网页。

## v1.0.1 显示问题排查

点击浏览器扩展栏的绿色文件夹图标查看连接状态。网页未连接时，请检查站点访问权限并刷新已打开的标签页。若侧栏布局无法识别，点「打开会话夹」可使用独立面板。无账号 ID 或可识别头像时，点「选择本地分区」并为当前账号指定固定名称。旧版自动分区保持不变。

## 使用

- 点「会话夹」旁的 ＋ 创建顶层目录。首次创建可设为默认，之后从目录的 ⋯ 菜单更改或取消。新建普通聊天并首次发送后自动归类。
- 从目录行 ＋ 新建，或点「本次」临时指定位置。首发后恢复默认。项目、临时聊天和自定义 GPT 不在自动归类范围。
- 从最近对话拖入目录，也可悬停聊天点移动按钮。文件夹中部接收子目录，边缘调整顺序，分组标题接收顶层目录。最多三级。误操作可在 5 秒内撤销，其他操作已写入时会拒绝覆盖。
- 删除目录时子目录提升一级，直属聊天解除关联。原始聊天仍在 ChatGPT。网页已删除或归档的会话可能留有本地索引，可从目录中移出。
- 分组 ⋯ 可导出和恢复 JSON。恢复必须匹配当前分区，确认后替换。备份含聊天标题、会话 ID 及目录，请妥善保存。

## 数据和兼容性

仅匹配 https://chatgpt.com/*，只申请 storage。没有外部服务器、网络请求或遥测。扩展不读取聊天正文、Cookie 和令牌。数据保存在当前浏览器本地，卸载、换配置文件或换设备可能丢失。

依据网页提供的用户标识或头像路径、工作区标识或资料区域文字生成本地分区指纹。这不是官方身份接口，头像或界面变化可能使旧分区暂不可见。请避免多个账号共用一个浏览器配置。无法确认身份时显示「选择本地分区」，每个账号和工作区请使用不同的名称，刷新后重新输入。此名称仅用于本机分类，并非访问密码。切换账号前请退出手动分区。新建检测依赖普通首页的首发事件、新路由与侧栏链接同时匹配，未识别时可手动整理。仅同步已加载的标题。

## 开发与验收

直接加载原生 JavaScript，无生产依赖和构建步骤。model.js 管理目录与校验，worker.js 串行写入，sidebar.js 适配网页并渲染。使用 Node 22+。

```sh
node --test tests/model.test.js
npm install --no-save playwright@1.56.1
npx playwright install chromium
node tests/browser.cjs
```

Linux 无桌面时用 xvfb-run -a 运行浏览器测试。测试使用隔离的 Chromium 配置和拦截的模拟网页，绝不向 ChatGPT 发送测试消息。真实登录页仍需验证不同布局下的账号识别、原生项目拖放、临时聊天、侧栏折叠、深浅色与多标签页交错首发。
