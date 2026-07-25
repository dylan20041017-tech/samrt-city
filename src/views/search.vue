<template>
  <div class="btn">
    <el-button @click="handleSearch">拉框查询</el-button>
  </div>

  <div class="table-container" v-show="tableData.length">
    <el-table :data="tableData" style="width: 100%" max-height="250">
      <el-table-column prop="id" label="id" width="180" />
      <el-table-column prop="event_num" label="事故编号" width="180" />
      <el-table-column prop="area" label="区域" />
      <el-table-column prop="car_num" label="车牌号" />
      <el-table-column prop="level" label="事故等级" />
      <el-table-column prop="name" label="事故名称" />
    </el-table>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, getCurrentInstance, ref } from "vue";
import { DrawPolygon, DrawEvent } from "@antv/l7-draw";
import { PointLayer } from "@antv/l7";
import { pointsWithinPolygon } from "@turf/turf";
import { useAsync } from "../hook/useAsync";
import { getWuhanEvents } from "../api/module/wuhanEvent";

const { proxy } = getCurrentInstance();
let scene = null;
let drawer = null;
let eventsLayer = null;
let eventsData = null;
const tableData = ref([]);

const handleSearch = () => {
  if (!scene) return;
  if (!eventsData) {
    console.warn("事件数据尚未加载");
    return;
  }
  tableData.value.length = 0;
  if (drawer) {
    drawer.destroy();
    drawer = null;
  }
  if (eventsLayer) {
    scene.removeLayer(eventsLayer);
    eventsLayer = null;
  }
  drawer = new DrawPolygon(scene, {
    maxCount: 1,
  });
  drawer.on(DrawEvent.Add, (polygonFeature) => {
    const result = pointsWithinPolygon(eventsData, polygonFeature);
    if (result && result.features) {
      tableData.value = result.features.map((item) => ({
        ...item.properties,
        center: item.geometry.coordinates,
      }));
    }
    eventsLayer = new PointLayer()
      .source(result)
      .shape("circle")
      .animate(true)
      .size(40)
      .color("red");
    scene.addLayer(eventsLayer);
    drawer.destroy();
    drawer = null;
  });
  drawer.enable();
};

onMounted(() => {
  scene = proxy.$global.scene;
  useAsync(getWuhanEvents, {
    onSuccess(data) {
      eventsData = data;
    },
  });
});

onBeforeUnmount(() => {
  if (drawer) {
    drawer.destroy();
    drawer = null;
  }
  if (eventsLayer) {
    scene.removeLayer(eventsLayer);
    eventsLayer = null;
  }
});
</script>

<style scoped>
.btn {
  position: absolute;
  top: 150px;
  right: 100px;
  z-index: 9;
}
.table-container {
  position: absolute;
  width: 70%;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9;
}
:deep(.el-table) {
  background-color: transparent;
}
:deep(.el-table tr) {
  background-color: transparent;
}
:deep(.el-table th.el-table__cell) {
  background-color: transparent;
}
:deep(.el-table th.el-table__cell.is-leaf),
:deep(.el-table td.el-table__cell) {
  border-bottom: unset;
}
</style>
