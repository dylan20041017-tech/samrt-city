import request from "../request";

export function getWuhanBridges() {
  return request.get("/Wuhan_bridge");
}
