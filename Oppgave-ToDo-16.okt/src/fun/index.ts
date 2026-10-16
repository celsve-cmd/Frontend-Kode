//Map, filter, prop, pipe, compose, curry, clone, equals, isNil, isEmpty, isNotEmpty, isNotNil, not, and, or, ifElse, when, unless


import type { Func, Mapper, Predicate } from "../types";


//TRE BYGGEKLOSSER
export const map =
    <T, U>(mapper: Mapper<T, U>) =>
        (array: T[]): U[] =>
            array.map(mapper);

export const filter =
    <T>(predicate: Predicate<T>) =>
        (array: T[]): T[] =>
            array.filter(predicate);

export const prop =
    <T, K extends keyof T>(key: K) =>
        (object: T): T[K] =>
            object[key];



//DE TRE HJELPEFUNKSJONENE
export const equals =
    <T>(value: T): Predicate<T> =>
        (actual: T): boolean =>
            actual === value;

export const negated =
    <T>(predicate: Predicate<T>): Predicate<T> =>
        (value: T): boolean =>
            !predicate(value);

export const filterWhere =
    <T, K extends keyof T>(
        getValue: Func<T, T[K]>,
        value: T[K]
    ) =>
        (array: T[]): T[] =>
            array.filter(item => getValue(item) === value);


//FILTERE
export const sortBy =
    <T>(getValue: Func<T, string>) =>
        (array: T[]): T[] =>
            [...array].sort((a, b) =>
                getValue(a).localeCompare(getValue(b))
            );

//PIPE
export const pipe =
    (...functions: Func<any, any>[]) =>
        (value: any): any =>
            functions.reduce(
                (current, fn) => fn(current),
                value
            );

export const identity =
    <T>(value: T): T =>
        value;

    export const length =
    <T>(array: T[]): number =>
        array.length;

export const compose =
    (...functions: Func<any, any>[]) =>
    (value: any): any =>
        functions.reduceRight(
            (current, fn) => fn(current),
            value
        );