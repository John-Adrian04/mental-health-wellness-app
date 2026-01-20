import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { fallbackMessages } from './services/fallbackMessages'
createApp(App).use(router).mount('#app')