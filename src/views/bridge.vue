<template></template>

<script setup>
import { useAsync } from "../hook/useAsync";
import { onMounted, onBeforeUnmount, getCurrentInstance } from "vue";
import { LineLayer, Popup } from "@antv/l7";
import { getWuhanBridges } from "../api/module/wuhanBridge";

const bridgeLayer = new LineLayer();
const { proxy } = getCurrentInstance();
const scene = proxy.$global.scene;

const popup = new Popup();

bridgeLayer.on("click", (e) => {
  console.log(e);
  const {
    feature: {
      properties: { name, info },
    },
  } = e;
  popup.setHTML(
    `<p style="max-height: 200px; overflow-x: hidden; overflow-y: scroll">${info}</p>`
  );
  popup.setTitle(name);
  popup.setLngLat(e.lngLat);
});

onMounted(() => {
  scene.map.flyTo({
    center: [114.35, 30.6],
    zoom: 11,
    bearing: 30,
    pitch: 60,
  });
  scene.addPopup(popup);
  useAsync(getWuhanBridges, {
    onSuccess(data) {
      console.log(data);
      bridgeLayer
        .source(data)
        .shape("arc3d")
        .size(40)
        .color("name", ["blue", "red", "green", "yellow"]);
      scene.addLayer(bridgeLayer);
    },
  });
});

onBeforeUnmount(() => {
  scene.removeLayer(bridgeLayer);
  scene.removePopup(popup);
});
</script>

<style scoped></style>
