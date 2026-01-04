type Exact<T, U extends T = T> = U & Record<Exclude<keyof U, keyof T>, never>;
