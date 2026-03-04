export const buildQueryString = (
  baseUrl: string,
  params: Record<string, string | undefined>
): string => {
  const [url, queries] = baseUrl.split('?');
  const searchParams = new URLSearchParams(queries);

  Object.entries(params).forEach(([key, value]) => {
    if (value) {
      searchParams.set(key, value);
    } else {
      searchParams.delete(key);
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `${url}?${queryString}` : url;
};
