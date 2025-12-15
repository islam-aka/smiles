const useDebounce = <F extends (...args: any[]) => any>(fn: F, delay: number) => {
  let timer: ReturnType<typeof setTimeout>;
  return function (this: any, ...args: Parameters<F>) {
    const context = this;
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
};

export { useDebounce };
