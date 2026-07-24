<template>

</template>

<script setup>
import { getCurrentInstance, onBeforeUnmount } from "vue";
const { proxy } = getCurrentInstance();
const scene = proxy.$global.scene;

function rotate() {
  const center = scene.map.getCenter();
  center.lng += 1;
  scene.map.easeTo({
    center,
    zoom: 2,
    bearing: 0,
    pitch: 0,
    easing: (t) => t,
    duration: 500,
  });
}
rotate();

scene.map.on("moveend", rotate);

onBeforeUnmount(() => {
  scene.map.off("moveend", rotate);
});
</script>

<style scoped></style>
