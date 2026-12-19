# dsh-skin-qq2006

DSH Web 的 2006 年即时通讯风格主题。钢蓝渐变标题栏、青绿选中态、斜面按钮和米黄提示框使用原创配色与图形。

![DSH Web 会话预览](docs/preview.png)

## 安装本地包

在主题压缩包所在目录执行，随后重启 DSH Web。使用其他 profile 时替换 `web`。

```powershell
dsh plugin --profile web add ./dsh-skin-qq2006-1.3.0.tgz
dsh web
```

也可以在源码目录执行 `npm run build` 后用 `dsh plugin --profile web add .` 安装。主题加载后自动生效，明暗配色跟随 DSH 的「浅色 / 深色 / 跟随系统」设置。

## 实测环境

DSH Web `0.3.0-rc.4`，Windows 和 Chrome。桌面（1440 × 900）及窄屏（390 × 844）均检查了主要控件的尺寸和点击位置、会话标签及命令面板。发送和停止使用本地模拟模型验证。

## 卸载

```powershell
dsh plugin --profile web remove dsh-skin-qq2006
```

插件停用时会清理样式；重启 DSH Web 后也会恢复原有外观。

## 开发

修改 `src/skin.css` 后运行 `npm run build`，将 CSS 和原创图标编入 `lib/client.js`。构建无需第三方依赖，提交源码时一并提交生成的浏览器入口。

插件使用 DSH 的 Cordis 浏览器入口，启用时添加一个作用域标记和一张样式表。会话栏、侧栏和输入区优先使用宿主的 DOM 标记定位，少数装饰细节使用限定容器的 CSS Modules 后缀。视觉规则保留原有尺寸、滚动和层级。发送、停止、重试和发送中的图标均由 DSH 绘制。键盘焦点、字体偏好和高对比度模式也由 DSH 管理。

## 许可证

MIT。本项目是独立主题，与腾讯无关联。
