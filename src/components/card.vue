<template>
  <div class="card">
    <div class="header">
      <slot name="header"></slot>
    </div>
    <div class="content">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.card {
  --width: 350px;
  --content-min-height: 100px;
  --header-height: 35px;
  color: white;
  margin-bottom: 15px;
}
.header {
  width: var(--width);
  height: var(--header-height);
  background-image: url(/src/assets/images/chart-item.png);
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center;
  padding-left: 2cqh;
  text-align: center;
}
.content {
  width: var(--width);
  min-height: var(--content-min-height);
  background-image: linear-gradient(to bottom, #1a11cbb6, #0f2aa0);
  border-radius: 15px;
  margin-top: 10px;
  position: relative;
  padding: 10px;
}
.content::before {
  content: "";
  display: block;
  width: 100px;
  height: 30px;
  position: absolute;
  left: -1px;
  top: -2px;
  background-image: url(/src/assets/images/border.png);
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center;
  border-radius: 10px;
  transform: rotate(180deg);
}
.content::after {
  content: "";
  display: block;
  width: 100px;
  height: 30px;
  position: absolute;
  right: -1px;
  bottom: -2px;
  background-image: url(/src/assets/images/border.png);
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center;
  border-radius: 10px;
}
</style>
