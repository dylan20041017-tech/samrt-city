<template>
  <div class="left">
    <card>
      <template #header>武汉各区出行人口统计 </template>
      <template #content>
        <ColumnChart
          class="chart"
          v-bind="people_config"
          :data="people_data"
        ></ColumnChart>
      </template>
    </card>
    <card>
      <template #header>武汉各区实时公交在线表</template>
      <template #content>
        <RoseChart
          class="chart"
          v-bind="bus_config"
          :data="bus_data"
        ></RoseChart>
      </template>
    </card>
  </div>
  <div class="right">
    <card>
      <template #header>武汉三镇人口统计</template>
      <template #content>
        <PieChart class="chart" v-bind="city_config"></PieChart>
      </template>
    </card>
    <card>
      <template #header>三甲医院</template>
      <template #content>
        <div class="list">
          <div class="item" v-for="item in hospitals" :key="item.name">
            <div class="icon">
              <img :src="item.path" alt="" />
            </div>
            <div class="name">{{ item.name }}</div>
          </div>
        </div>
      </template>
    </card>
    <card>
      <template #header>高校学生统计 </template>
      <template #content>
        <div class="list">
          <div class="item" v-for="item in schools" :key="item.name">
            <div class="icon">
              <img :src="item.path" alt="" />
            </div>
            <div class="name">{{ item.name }}</div>
          </div>
        </div>
      </template>
    </card>
  </div>
</template>

<script setup>
import card from "../components/card.vue";
import { useLeftTop } from "../data/people";
import { useLeftBottom } from "../data/bus";
import { useRightTop } from "../data/cityPeople";
import { ColumnChart, PieChart, RoseChart } from "@opd/g2plot-vue";

const { people_config, people_data } = useLeftTop();
const { bus_data, bus_config } = useLeftBottom();
const { city_config } = useRightTop();

const hospitals = [
  {
    path: "/src/assets/icons/医院.png",
    name: "医院30家",
  },
  {
    path: "/src/assets/icons/门诊.png",
    name: "门诊部300个",
  },
  {
    path: "/src/assets/icons/病床.png",
    name: "病床3000张",
  },
];

const schools = [
  {
    path: "/src/assets/icons/学校.png",
    name: "高校130家",
  },
  {
    path: "/src/assets/icons/学生.png",
    name: "在校大学生100万",
  },
];
</script>

<style scoped>
.left {
  position: absolute;
  top: 30px;
  left: 2ex;
  height: 100vh;
  padding: 80px 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  z-index: 5;
  pointer-events: none;
}
.left > * {
  pointer-events: auto;
}
.right {
  position: absolute;
  top: 30px;
  right: 2ex;
  height: 100vh;
  padding: 80px 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  z-index: 5;
  pointer-events: none;
}
.right > * {
  pointer-events: auto;
}
.chart {
  width: 100%;
  height: 180px;
}
.list {
  width: 100%;
  display: flex;
  justify-content: space-around;
}
.list .item {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.list .item img {
  width: 50px;
  height: 50px;
}
.list .item .name {
  font-size: 14px;
}
</style>
