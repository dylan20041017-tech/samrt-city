<template>
  <div id="map"></div>
</template>

<script setup>
import mapboxgl from "mapbox-gl";
import { Scene, Mapbox } from "@antv/l7";
import { onMounted, getCurrentInstance } from "vue";
import request from "@/api/request";
import { getFlyEnd } from "@/api/module/flyEnd";
import { useAsync } from "@/hook/useAsync";

const { proxy } = getCurrentInstance();
console.log(proxy);

useAsync(getFlyEnd, {
  onSuccess: function (res) {
    console.log(res);
  },
});

onMounted(() => {
  let token = `REMOVED_TOKEN`;
  mapboxgl.accessToken = token;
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
  });
  proxy.$global.scene = scene;
});
</script>

<style scoped>

</style>