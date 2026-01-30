import "primeicons/primeicons.css";
import { createApp } from "vue";
import App from "./App.vue";
import { setupPrimeVue } from "./plugins/primevue";
import "./styles/style.css";

const app = createApp(App);

setupPrimeVue(app);

app.mount("#app");
