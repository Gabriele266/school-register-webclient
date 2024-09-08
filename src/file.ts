/*
 * Copyright (c) 2022-2024. Cavallo StrateX
 *
 * Author: Gabriele Cavallo
 * Description:
 *
 */

export const isLongherThan = <T>(vett: number[], n: number): T => {
    return vett.length > n as unknown as T
}

const t = isLongherThan<boolean>([4, 5, 8], 5)