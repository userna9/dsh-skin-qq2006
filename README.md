# DSH 玻璃蓝 2008 · 天蓝版

采用 2008 年桌面即时通讯软件风格的 DeepSeek Harness Web 主题。浅色界面将天蓝高光集中在标题栏、工具栏与窄边框，会话列表、聊天记录和输入区保持白底。金边发送键、GLASS 08 标牌、耳机企鹅及 23 款彩色功能图标都是原创绘图。主题跟随 DSH 的浅色、深色和高对比度设置。

配色取自参考截图中天蓝窗框和白底内容区的搭配。 [QQ2008 蓝色皮肤截图](https://image.woshipm.com/wp-files/2014/04/d9feace6b40129c8383babd8d6260cf42.jpg) · [2008 年聊天窗口评测](https://soft.zol.com.cn/107/1077507.html)

![DSH Web 中文界面预览](docs/preview.png)

## 安装

打开 DSH Web 的「插件」，选择「添加插件」→「安装第三方插件」，将以下地址粘贴到「包名或地址」。

```text
https://raw.githubusercontent.com/userna9/dsh-skin-qq2006/glass2008-v1.1.0/dist/dsh-skin-glass2008-1.1.0.tgz
```

点击「安装」，完成后点「立即启用」。如果已经安装了本主题的旧版，请先卸载旧版，再用上面的地址安装。如果正在使用 2006 版或其他皮肤，请先停用它。

也可以在 PowerShell 中安装。

```powershell
dsh plugin --profile web add "https://raw.githubusercontent.com/userna9/dsh-skin-qq2006/glass2008-v1.1.0/dist/dsh-skin-glass2008-1.1.0.tgz"
```

这条命令也可将本主题从 1.0.0 升级至 1.1.0。可使用 `dsh plugin --profile web remove dsh-skin-glass2008` 卸载。 [下载 v1.1.0 安装包](dist/dsh-skin-glass2008-1.1.0.tgz)

### Windows 桌面版的 pnpm 缓存冲突

如果安装天蓝版时提示「插件安装失败」，展开「查看安装详情」。本次在 Windows 的 DSH 桌面版上看到的是下面这个报错，路径已用示例代替。

```text
[ERR_PNPM_UNEXPECTED_STORE] Unexpected store location
... currently linked from the store at "C:\Users\YourName\AppData\Local\pnpm\store\v11".
pnpm now wants to use the store at "C:\Users\YourName\.pnpm-store\v11" ...
```

这表示桌面配置的 `node_modules` 已经链接到一个 pnpm store，而本次安装选中了另一个。实测中，pnpm 无法跨盘硬链接，改用了回退路径。让桌面配置沿用已有的 store 后，原安装包即可重试。 [pnpm 错误说明](https://pnpm.io/errors#err_pnpm_unexpected_store)

1. 从安装详情里记下「安装位置」，并找到 `currently linked from the store at` 后面的已有 store 路径。
2. 在「安装位置」对应的文件夹里备份 `pnpm-workspace.yaml`。默认桌面配置文件位于 `%USERPROFILE%\.dsh\profiles\desktop\pnpm-workspace.yaml`。
3. 在文件顶层添加 `storeDir`，已有这个键时修改原值。填写步骤 1 里已有 store 的根目录。以日志中的 `store\v11` 为例，配置时填写上一级 `store`，pnpm 11 会自行加上 `v11`。把下面的示例路径替换成你自己的。

   ```yaml
   storeDir: 'C:/Users/YourName/AppData/Local/pnpm/store'
   ```

4. 保存后回到 DSH，点「重试」。安装完成后点「立即启用」。这次用同一个 v1.1.0 安装包重试，安装和启用均成功。

## 兼容性

在 Windows、Chrome 和 DSH Web `0.3.0-rc.4` 上，以 1440 × 900 和 390 × 844 分辨率对比换肤前后的控件尺寸、位置及点击命中点。实测会话面板、命令菜单、附件、模型菜单和设置。发送和停止通过本地模拟模型验证。

![390 像素宽的 DSH Web 界面与命令菜单](docs/preview-mobile.png)

## 开发

`npm run build` 将 `src/skin.css` 和原创绘图打包到 `lib/client.js`。彩色图标按 DSH 的 `data-icon` 产品图标标识绑定，图标资源可用后才切换。高对比度模式继续使用原生图标。禁用插件时会清理样式。

采用 MIT 许可。本项目与腾讯无关联。
