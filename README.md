# v-monaco

适用于 Vue 2 的 Monaco Editor 组件。通过 `v-model` 同步编辑器内容，并按需配置语言、主题、尺寸和 Monaco 编辑器选项。

## 快速开始

使用 Node.js 24 运行本仓库的示例。服务启动后，打开终端显示的本地地址。

```sh
git clone https://github.com/p0page/v-monaco.git
cd v-monaco
npm ci
npm run serve
```

完整示例见 [`example/App.vue`](./example/App.vue)。Monaco Worker 的配置见 [`example/main.js`](./example/main.js)。

## 组件用法

在本仓库的 `example/` 目录中，可以从 `../src` 导入组件。

```vue
<template>
  <monaco-editor v-model="code" language="javascript" theme="vs-dark" :height="400" />
</template>

<script>
import MonacoEditor from '../src'

export default {
  components: { MonacoEditor },
  data () {
    return { code: 'console.log("Hello, Monaco!")' }
  }
}
</script>
```

已发布的 npm 版本可用 `npm install v-monaco` 安装。本文的本地示例和构建命令适用于当前仓库源码。[npm 发行页](https://www.npmjs.com/package/v-monaco)

## API

| 属性 | 默认值 | 用途 |
| --- | --- | --- |
| `value` | 必填 | 编辑器文本，通常通过 `v-model` 传入。 |
| `width`、`height` | `100%` | 接受 CSS 尺寸字符串或像素数值。 |
| `language` | `javascript` | 编辑器模型使用的语言。 |
| `theme` | `vs-dark` | Monaco 主题。 |
| `options` | `{}` | 传给 Monaco 的编辑器选项。 |
| `auto-focus` | `false` | 组件挂载后自动聚焦。 |

编辑器内容变化时触发 `input(value, event)`，分别传出当前文本和 Monaco 的变更事件。通过组件 `ref` 可以调用 `getEditor()` 获取 Monaco 实例、`focus()` 聚焦或 `handleResize()` 重新布局。

## 构建与检查

| 命令 | 用途 |
| --- | --- |
| `npm run build` | 将 CommonJS 和 UMD 库文件输出到 `dist/`。 |
| `npm run build:example` | 将示例网页输出到 `dist/`。 |
| `npm run lint` | 检查源码。 |

两条构建命令共用 `dist/`，后执行的构建会替换前一份产物。

## 许可证

[MIT](./LICENSE)
