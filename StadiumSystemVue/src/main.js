// import './assets/main.css'


import { createApp } from 'vue'
import App from './App.vue'
import router from '../src/router'; // استيراد الراوتر
import { createPinia } from 'pinia';
import { useAuthStore } from './store/auth'

import './assets/styles.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap';

const app = createApp(App);

app.use(router); // إضافة الراوتر للتطبيق
app.use(createPinia());

app.mount('#app');

const auth = useAuthStore()
auth.checkAuth()