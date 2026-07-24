import request from "../request";

export function getWuhanRoads() {
  return request.get("/Wuhan_roads");
}
