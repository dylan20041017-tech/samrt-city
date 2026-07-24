<template>
  <div class="bottom">
    <div class="list">
      <div v-for="(item, index) in list" :key="index" class="item">
        <router-link :to="item.path" class="router-link">
          <div class="icon">
            <i :class="['iconfont', item.icon]"></i>
          </div>
          <div class="name">{{ item.name }}</div>
        </router-link>
      </div>
      <el-popover
        placement="top"
        trigger="hover"
        popper-style="background-color:rgba(9, 15, 174, 0.59);"
      >
        <template #reference>
          <div
            class="item"
            style="
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
            "
          >
            <div class="icon">
              <i class="iconfont icon-chizi"></i>
            </div>
            <div class="name">地球自转</div>
          </div>
        </template>
        <template #default>
          <div class="measure-list">
            <div v-for="(item, index) in measureList" :key="index" class="item">
              <router-link :to="'measure' + item.path">
                <div class="icon">
                  <i :class="['iconfont', item.icon]"></i>
                </div>
              </router-link>
            </div>
          </div>
        </template>
      </el-popover>
    </div>
  </div>
</template>

<script setup>
import "../assets/iconfont/iconfont.css";
const list = [
  {
    name: "地球自转",
    icon: "icon-icon_website_huabanfuben",
    path: "/rotate",
  },
  {
    name: "控制台",
    icon: "icon-diannao",
    path: "/plot",
  },
  {
    name: "城市建筑",
    icon: "icon-jianzhu",
    path: "/city",
  },
  {
    name: "航线图",
    icon: "icon-feiji",
    path: "/fly",
  },
  {
    name: "查询",
    icon: "icon-fangdajing",
    path: "/search",
  },
  {
    name: "桥梁",
    icon: "icon-qiaoliang",
    path: "/bridge",
  },
];

const measureList = [
  {
    icon: "icon-xian",
    path: "/line",
  },
  {
    icon: "icon-duobianxing",
    path: "/polygon",
  },
  {
    icon: "icon-yuanxing",
    path: "/circle",
  },
  {
    icon: "icon-xingzhuang-juxing",
    path: "/rect",
  },
];
</script>

<style scoped>
.bottom {
  width: 100vw;
  height: 80px;
  position: fixed;
  bottom: 0;
  left: 0;
  transform: rotate(180deg);
  background-image: url("/src/assets/images/bottom.png");
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  user-select: none;
}
.list {
  display: flex;
  transform: rotate(180deg);
  margin-bottom: 10px;
}
.item {
  --size: 30px;
  margin: 0 5px;
}
.router-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.list .item .icon {
  width: var(--size);
  height: var(--size);
  text-align: center;
  line-height: var(--size);
  background-color: rgba(18, 29, 170, 0.678);
  border-radius: 50%;
}
.item .name {
  margin-top: 5px;
  font-size: 14px;
}
.measure-list {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
}
</style>