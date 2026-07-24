<template></template>

<script setup>
import { watch, onMounted, onBeforeUnmount, getCurrentInstance } from "vue";
import { DrawLine, DrawPolygon, DrawCircle, DrawRect } from "@antv/l7-draw";
import { useRoute } from "vue-router";

const route = useRoute();
let drawer = null;

function draw(scene, type) {
  if (drawer) {
    drawer.destroy();
    drawer = null;
  }
  switch (type) {
    case "line":
      drawer = new DrawLine(scene, {
        distanceOptions: {},
      });
      break;
    case "polygon":
      drawer = new DrawPolygon(scene, {
        distanceOptions: {},
        areaOptions: {},
      });
      break;
    case "circle":
      drawer = new DrawCircle(scene, {
        distanceOptions: {},
        areaOptions: {},
      });
      break;
    case "rect":
      drawer = new DrawRect(scene, {
        distanceOptions: {},
        areaOptions: {},
      });
      break;
  }
  drawer.enable();
}

const { proxy } = getCurrentInstance();
let scene = null;

onMounted(() => {
  scene = proxy.$global.scene;
  draw(scene, route.params.type);
});

watch(
  () => route.params.type,
  (newType) => {
    if (scene) draw(scene, newType);
  }
);

onBeforeUnmount(() => {
  if (drawer) {
    drawer.destroy();
    drawer = null;
  }
});
</script>

<style scoped></style>
