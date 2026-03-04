import { useSearchParams } from 'next/navigation';

// Use tuple for 'params' so TypeScript knows which params are allowed
export default function useGetSearchParams<T extends string>(
  params: readonly T[] = []
): Record<T[number], string | null> {
  const searchParams = useSearchParams();

  // Convert the params array into a list of [key, value] pairs, then use Object.fromEntries to construct the object
  return Object.fromEntries(params.map((param) => [param, searchParams.get(param)])) as Record<
    T[number],
    string | null
  >;
}
