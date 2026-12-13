// 01 — Event loop basics: sync code vs. setTimeout vs. the Promise executor
//
// Expected output:  A, C, D, B
//
// Why:
// - JavaScript runs on ONE thread. All synchronous code (the "call stack") runs to completion first.
// - setTimeout(fn, 0) does NOT run fn immediately. It schedules fn as a *macrotask* (task queue),
//   which only runs after the call stack is empty. "0 ms" means "as soon as possible", not "now".
// - The function you pass to `new Promise(...)` (the "executor") runs SYNCHRONOUSLY, right away.
//   That's why 'C' prints before 'D'. Only `.then/.catch/.finally` callbacks are async (see file 02).

console.log('A'); // sync

setTimeout(() => {
    console.log('B'); // macrotask: runs after all sync code
}, 0);

new Promise((resolve) => {
    console.log('C'); // executor: sync!
    resolve();
});

console.log('D'); // sync
