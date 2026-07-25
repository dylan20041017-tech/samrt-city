import request from "../request";

export function getWuhanEvents() {
  return request.get("/Wuhan_events");
}
