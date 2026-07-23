import axios from "axios";
import eventEmitter from "./eventMitter";
const RequestEnum = {
  TimeOut: 10000,
  FALL: 500, //服务器异常
  SUCCESS: 200, //请求成功
  INVALID: 400, //参数有问题
};

class Request {
  constructor(config) {
    this.service = axios.create(config);
    this.service.interceptors.request.use((config) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.service.interceptors.response.use(
      (response) => {
        const { data } = response;
        if (data.code === RequestEnum.SUCCESS) {
          eventEmitter("API:SUCCESS", data.data);
          // 请求成功
        } else if (data.code === RequestEnum.INVALID) {
          eventEmitter("API:INVALID", data.data);
        } else if (data.code === RequestEnum.FALL) {
          eventEmitter("API:NETWORK_ERROR", data.data);
        }
        return data;
      },
      (error) => {
        eventEmitter("API:NETWORK_ERROR", error.data);
        return Promise.reject(error);
      }
    );
  }
  get(url, params) {
    return this.service.get(url, { params });
  }
  post(url, params) {
    return this.service.get(url, params);
  }
  put(url, params) {
    return this.service.put(url, params);
  }
  delete(url, params) {
    return this.service.put(url, { params });
  }
}

const config = {
  baseURL: "http://localhost:8080",
  timeout: RequestEnum.TimeOut,
};

let request = new Request(config);
export default request;