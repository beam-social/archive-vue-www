import '@/assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import vMarkdown from './directives/v-markdown'

const app = createApp(App)

app.directive('markdown', vMarkdown)
app.use(router)

app.mount('#app')
