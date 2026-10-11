export function getRandomInt(min: number, max: number) {
    // Validate inputs
    if (!Number.isInteger(min) || !Number.isInteger(max)) {
        throw new Error("Both min and max must be integers.");
    }
    if (min > max) {
        throw new Error("min must be less than or equal to max.");
    }

    // Generate random integer
    return Math.floor(Math.random() * (max - min + 1)) + min;
}