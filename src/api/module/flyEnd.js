import request from "../request";

export function getFlyEnd() {
  return request.get("/fly_end");
}