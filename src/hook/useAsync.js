import { ref, shallowRef, watchEffect } from "vue";

export function useAsync(fn, options) {
  const {
    isShallow = false,
    isImmediate = true,
    params = [],
    onBefore,
    onSuccess,
    onError,
  } = options;

  const isloading = ref(true);
  const data = isShallow ? shallowRef() : ref();

  const execute = async (...args) => {
    try {
      isloading.value = true;
      onBefore && onBefore();
      const result = await fn(...args);
      data.value = result;
      onSuccess && onSuccess(result);
      return result;
    } catch (error) {
      onError && onError(error);
      return undefined;
    } finally {
      isloading.value = false;
    }
  };

  if (isImmediate) {
    watchEffect(() => {
      execute(...params);
    });
  }

  return {
    data,
    execute,
    isloading,
  };
}