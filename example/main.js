import Vue from 'vue'
import CssWorker from 'monaco-editor/esm/vs/language/css/css.worker.js?worker'
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker.js?worker'
import HtmlWorker from 'monaco-editor/esm/vs/language/html/html.worker.js?worker'
import TypeScriptWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker.js?worker'
import App from './App.vue'

const workers = new Map([
  ['css', CssWorker],
  ['scss', CssWorker],
  ['less', CssWorker],
  ['html', HtmlWorker],
  ['handlebars', HtmlWorker],
  ['razor', HtmlWorker],
  ['javascript', TypeScriptWorker],
  ['typescript', TypeScriptWorker]
])

self.MonacoEnvironment = {
  getWorker (moduleId, label) {
    const Worker = workers.get(label) || EditorWorker
    return new Worker()
  }
}

Vue.config.productionTip = false

new Vue({
  render: h => h(App),
}).$mount('#app')
