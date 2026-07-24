<template>
  <top />
  <div id="map"></div>
  <bottom />
  <router-view />


</template>

<script setup>
import mapboxgl from "mapbox-gl";
import { Scene, Mapbox } from "@antv/l7";
import { onMounted, getCurrentInstance } from "vue";
import request from "@/api/request";
import { useAsync } from "@/hook/useAsync";
import top from "@/components/top.vue";
import bottom from "@/components/bottom.vue";
import useControl from "@/hook/useControl";

const { proxy } = getCurrentInstance();
// console.log(proxy);



onMounted(() => {
  mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;
  const map = new mapboxgl.Map({
    container: "map", // container id
    style: "mapbox://styles/mapbox/dark-v11",
    center: [114.3, 30.5],
    zoom: 14,
  });
  const scene = new Scene({
    id: "map",
    map: new Mapbox({
      mapInstance: map,
    }),
    logoVisible: false,
  });

  map.on("move", () => {
    const center = map.getCenter();
    console.log(center);
    map.setFog({
      color: `hsl(0,0,${Math.abs(center.lng) / 360})`,
      "high-color": `hsl(0,0,${Math.abs(center.lng) / 360})`,
    });
  });

  useControl(scene);
  proxy.$global.scene = scene;
});
</script>

<style scoped>
:deep(.mapboxgl-ctrl-top-left) {
  top: 120px;
  z-index: 1000;
}
:deep(.l7-control-container .l7-top) {
  top: 120px;
}
</style>