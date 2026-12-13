// 03 — async/await ordering
//
// Expected output:  Start, X, End, Y
//
// Why:
// - Calling an async function runs its body SYNCHRONOUSLY until the first `await`. So 'X' prints immediately.
// - `await value` pauses the function and schedules the rest as a microtask,
//   even if the value is not a promise (`await null` is like `await Promise.resolve(null)`).
// - Control returns to the caller, which prints 'End'. Then the microtask runs and prints 'Y'.
// - Mental model: everything after an `await` is a `.then()` callback.

async function test() {
    console.log('X'); // sync: part of the call
    await null;       // pause: rest of the function becomes a microtask
    console.log('Y'); // microtask
}

console.log('Start');
test(); // returns a Promise; we don't await it here
console.log('End');
