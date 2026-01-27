import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
import store from './store'
import '@mdi/font/css/materialdesignicons.css'
import './styles/main.css' // Import your global styles/fonts here

const app = createApp(App)

app.use(createPinia())
app.use(store)
app.use(router)
app.use(vuetify)

app.mount('#app')

