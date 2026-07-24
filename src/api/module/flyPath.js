import request from "../request";

export function getFlyPath() {
  return request.get("/fly_path");
}
