# v-monaco

A Monaco Editor component for Vue 2. Bind editor content with `v-model` and configure the language, theme, dimensions, and Monaco editor options.

## Quick start

Use Node.js 24 to run the example. Open the local URL shown in the terminal after the development server starts.

```sh
git clone https://github.com/p0page/v-monaco.git
cd v-monaco
npm ci
npm run serve
```

See the complete example in [`example/App.vue`](./example/App.vue) and the Monaco worker setup in [`example/main.js`](./example/main.js).

## Usage

In the repository's `example/` directory, import the component from `../src`.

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

Run `npm install v-monaco` to install the published package. The local example and build commands in this README use the current repository source. [View on npm](https://www.npmjs.com/package/v-monaco)

## API

| Prop | Default | Purpose |
| --- | --- | --- |
| `value` | Required | Editor text, usually supplied through `v-model`. |
| `width`, `height` | `100%` | CSS dimension strings or numbers in pixels. |
| `language` | `javascript` | Language used by the editor model. |
| `theme` | `vs-dark` | Monaco theme. |
| `options` | `{}` | Options passed to the Monaco editor. |
| `auto-focus` | `false` | Focus the editor after the component mounts. |

When the editor text changes, the component emits `input(value, event)` with the current text and Monaco's change event. Use a component `ref` to call `getEditor()` for the Monaco instance, `focus()` to focus the editor, or `handleResize()` to recalculate its layout.

## Build and lint

| Command | Purpose |
| --- | --- |
| `npm run build` | Write the CommonJS and UMD library files to `dist/`. |
| `npm run build:example` | Write the example site to `dist/`. |
| `npm run lint` | Lint the source files. |

Both builds use `dist/`. Each build replaces the previous output in that directory.

## License

[MIT](./LICENSE)
