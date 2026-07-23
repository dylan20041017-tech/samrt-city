const eventNames = [
  "API:INVALID", // 参数错误
  "API:NETWORK_ERROR", // 服务器异常
  "API:SUCCESS", // 成功
];

class EventMitter {
  #listeners = {
    "API:INVALID": new Set(),
    "API:NETWORK_ERROR": new Set(),
    "API:SUCCESS": new Set(),
  };

  on(eventName, listener) {
    this.#listeners[eventName].add(listener);
  }

  emit(eventName, ...args) {
    this.#listeners[eventName].forEach((listener) => listener(...args));
  }
}

export default new EventMitter();