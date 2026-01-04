import z from 'zod';

export const createLooseZodSchema =
  <T>() =>
  <S extends { [K in keyof T]: z.ZodTypeAny }>(
    shape: S & { [K in Exclude<keyof S, keyof T>]: never }
  ) =>
    z.object(shape);
