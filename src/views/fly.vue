<template></template>

<script setup>
import { useAsync } from "../hook/useAsync";
import { onMounted, onBeforeUnmount, getCurrentInstance } from "vue";
import { LineLayer, PointLayer } from "@antv/l7";
import { getFlyEnd } from "../api/module/flyEnd";
import { getFlyPath } from "../api/module/flyPath";

const flyEndLayer = new PointLayer();
const flyPathLayer = new LineLayer();
const flyLayer = new LineLayer();

const { proxy } = getCurrentInstance();
const scene = proxy.$global.scene;

let projection;

onMounted(() => {
  projection = scene.map.getProjection();
  const cameraObj = {
    center: {
      lng: 116.48743395745328,
      lat: 34.080537332563566,
    },
    bearing: 0,
    pitch: 63,
    zoom: 2.7,
  };
  scene.map.flyTo(cameraObj);
  scene.map.setProjection("mercator");
  scene.addImage("fly", "/src/assets/icons/fly.svg");

  useAsync(getFlyEnd, {
    onSuccess(data) {
      flyEndLayer
        .source(data)
        .shape("circle")
        .color("#ffed11")
        .animate(true)
        .size(40);
      scene.addLayer(flyEndLayer);
    },
  });

  useAsync(getFlyPath, {
    onSuccess(data) {
      flyPathLayer
        .source(data)
        .color("#ff6b34")
        .shape("arc3d")
        .size(2)
        .style({
          lineType: "dash",
          dashArray: [5, 5],
          opacity: 0.5,
        });
      scene.addLayer(flyPathLayer);

      flyLayer
        .source(data)
        .color("#ff6b34")
        .texture("fly")
        .shape("arc3d")
        .size(15)
        .animate({
          duration: 1,
          interval: 0.2,
          trailLength: 0.05,
        })
        .style({
          textureBlend: "replace",
          lineTexture: true, // 开启线的贴图功能
          iconStep: 10, // 设置贴图纹理的间距
        });
      scene.addLayer(flyLayer);
    },
  });
});

onBeforeUnmount(() => {
  scene.removeLayer(flyEndLayer);
  scene.removeLayer(flyPathLayer);
  scene.removeLayer(flyLayer);
  scene.removeImage("fly");
  scene.map.setProjection(projection);
});
</script>

<style scoped></style>
