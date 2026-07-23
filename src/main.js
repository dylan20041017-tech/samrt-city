import "./assets/main.css";

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";

const app = createApp(App);
console.log(app);
app.config.globalProperties.$global = {
  scene: null,
};
app.use(router);
app.use(ElementPlus);
app.mount("#app");