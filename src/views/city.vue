<template></template>

<script setup>
import { getWuhanBuildings } from "../api/module/wuhanBuiding";
import { getWuhanRoads } from "../api/module/wuhanRoads";
import { useAsync } from "../hook/useAsync";

import { onMounted, onBeforeUnmount, getCurrentInstance } from "vue";
import { PolygonLayer, LineLayer } from "@antv/l7";

const buildingLayer = new PolygonLayer({});
const roadsLayer = new LineLayer();

const { proxy } = getCurrentInstance();
const scene = proxy.$global.scene;

let resolve1, resolve2, promise1, promise2;
promise1 = new Promise((r) => (resolve1 = r));
promise2 = new Promise((r) => (resolve2 = r));

onMounted(() => {
  console.log(scene.map); // 1
  const cameraObj = {
    center: {
      lng: 114.35034951089858,
      lat: 30.598547747320268,
    },
    zoom: 10.23,
    bearing: 14,
    pitch: 52.7,
  };
  scene.map.flyTo(cameraObj);

  useAsync(getWuhanBuildings, {
    onSuccess: (data) => {
      buildingLayer
        .source(data)
        .shape("extrude")
        .filter((h) => h > 100)
        .color("#C997C7")
        .size("Elevation", (h) => h);
      scene.addLayer(buildingLayer);
      resolve1();
    },
  });

  useAsync(getWuhanRoads, {
    onSuccess: (data) => {
      console.log(data, "onSuccess");
      roadsLayer
        .source(data)
        .shape("line")
        .color("type", (v) => {
          switch (v) {
            case "motorway":
              return "#F9D371";
            case "motorway_link":
              return "#3DB2FF";
            case "trunk":
              return "green";
            case "trunk_link":
              return "#6E85B2";
            case "primary":
              return "#F47340";
            case "primary_link":
              return "#F6A9A9";
            case "secondary":
              return "#EF2F88";
            case "secondary_link":
              return "#5F7A61";
            case "tertiary":
              return "#1ee3cf";
            case "tertiary_link":
              return "#C2F784";
            case "pedestrian":
              return "#FFF89A";
            case "residential":
              return "rgba(22, 119, 255, .5)";
            case "road":
              return "#93FFD8";
            case "path":
              return "#BAFFB4";
            case "unclassified":
              return "#D3DEDC";
            case "service":
              return "#AEFEFF";
            case "living_street":
              return "#9B0000";
            case "track":
              return "#F5F5F5";
            case "highway":
              return "red";
            case "rail":
              return "#08ffc8";
            default:
              return "#FFE3E3";
          }
        })
        .animate({
          interval: 1, // 间隔
          duration: 1, // 持续时间，延时
          trailLength: 2, // 流线长度
        });
      scene.addLayer(roadsLayer);
      resolve2();
    },
  });
});

onBeforeUnmount(() => {
  Promise.all([promise1, promise2]).then(() => {
    scene.removeLayer(buildingLayer);
    scene.removeLayer(roadsLayer);
  });
});
</script>

<style scoped></style>
