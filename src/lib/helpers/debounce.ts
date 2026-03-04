/* eslint-disable @typescript-eslint/no-explicit-any */

const debouce = <T extends (...args: any[]) => Promise<any>>(func: T, delay: number) => {
  let id: ReturnType<typeof setTimeout>;

  return function timeoutFunc(...args: Parameters<T>): Promise<any> {
    if (id) clearTimeout(id);
    return new Promise((resolve, reject) => {
      id = setTimeout(async () => {
        try {
          const result = await func(...args);
          resolve(result); // Resolve the promise with the result
        } catch (error) {
          reject(error); // Reject the promise with the error
        }
      }, delay);
    });
  };
};

export default debouce;
