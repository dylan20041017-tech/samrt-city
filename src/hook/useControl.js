import {
  Fullscreen,
  Logo,
  Scale,
  MouseLocation,
  MapTheme,
} from "@antv/l7";
import mapboxgl from "mapbox-gl";
export default function useControl(scene) {
  const controlObject = {};

  controlObject["fullscreen"] = new Fullscreen({
    position: "topright",
  });
  controlObject["logo"] = new Logo({
    img: "http://www.x-zd.com/themes/simpleboot3_web/public/web/images/image/logo_03.png",
    href: "https://www.x-zd.com",
    position: "leftbottom",
  });
  // controlObject["scale"] = new Scale({
  //   position: "rightbottom",
  //   metric: true,
  // });
  controlObject["mouseLocation"] = new MouseLocation({
    transform: (position) => {
      return [
        "经度:" + position[0].toFixed(3) + "°",
        "纬度:" + position[1].toFixed(3) + "°",
      ];
    },
  });
  controlObject["mapTheme"] = new MapTheme({
    options: [
      {
        text: "navigation-day-v1",
        value: "mapbox://styles/mapbox/navigation-day-v1",
        img: "/src/assets/themes/navigation-day-v1.png",
      },
      {
        text: "navigation-night-v1",
        value: "mapbox://styles/mapbox/navigation-night-v1",
        img: "/src/assets/themes/navigation-night-v1.png",
      },
      {
        text: "satellite-streets-v12",
        value: "mapbox://styles/mapbox/satellite-streets-v12",
        img: "/src/assets/themes/satellite-streets-v12.png",
      },
      {
        text: "satellite-v9",
        value: "mapbox://styles/mapbox/satellite-v9",
        img: "/src/assets/themes/satellite-v9.png",
      },
      {
        text: "dark-v11",
        value: "mapbox://styles/mapbox/dark-v11",
        img: "/src/assets/themes/image.png",

      },
    ],
  });
  for (const key in controlObject) {
    scene.addControl(controlObject[key]);
  }
  const nav = new mapboxgl.NavigationControl({
    showCompass: true,
    showZoom: true,
    visualizePitch: true,
  });
  const scale = new mapboxgl.ScaleControl({
    metric: true,
  });
  scene.map.addControl(nav, "top-left");
  scene.map.addControl(scale, "bottom-right");
}