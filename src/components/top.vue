<template>
  <div class="header">
    <div class="title">智慧城市-武汉</div>
    <div class="time">
      <div class="data">{{ date }}</div>
      <div class="clock">{{ clock }}</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, ref } from "vue";
const now = new Date();
const date = ref(
  `${now.getFullYear()}-${format(now.getMonth() + 1)}-${format(now.getDate())}`
);
const clock = ref(
  `${format(now.getHours())}:${format(now.getMinutes())}:${format(now.getSeconds())}`
);

let id = setInterval(() => {
  const nowDate = new Date();
  date.value = `${nowDate.getFullYear()}-${format(nowDate.getMonth() + 1)}-${format(nowDate.getDate())}`;
  clock.value = `${format(nowDate.getHours())}:${format(nowDate.getMinutes())}:${format(nowDate.getSeconds())}`;
}, 1000);

function format(time) {
  if (time >= 10) {
    return time;
  } else {
    return "0" + time;
  }
}

onBeforeUnmount(() => {
  clearInterval(id);
});
</script>

<style scoped>
.header {
  width: 100vw;
  height: 120px;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9;
  background-image: url(/src/assets/images/header.png);
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  color: white;
}
.title {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 30px;
  font-weight: bold;
}
.time {
  position: absolute;
  top: 20px;
  left: 40px;
  font-size: 20px;
  font-family: "Times New Roman", Times, serif;
}
</style>