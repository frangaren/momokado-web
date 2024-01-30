/**
 * Shufless an array.
 * @param array An array.
 * @returns The array, shuffled.
 */
export function shuffle<T>(array: T[]): T[] {
    const result = [...array];
    for (let i = 0; i < array.length - 1; i++) {
        const j = Math.round(Math.random() * (array.length - i - 1) + i);
        const temp = result[i]!;
        result[i] = result[j]!;
        result[j] = temp;
    }
    return result;
}
