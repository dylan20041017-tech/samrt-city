import request from "../request";

export function getWuhanBuildings() {
  return request.get("/Wuhan_Buildings");
}
