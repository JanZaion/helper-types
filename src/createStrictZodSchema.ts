import z from 'zod';

export const createStrictZodSchema =
  <T>() =>
  <S extends { [K in keyof T]: z.ZodType<T[K]> }>(
    shape: S & { [K in Exclude<keyof S, keyof T>]: never }
  ) =>
    z.object(shape);
