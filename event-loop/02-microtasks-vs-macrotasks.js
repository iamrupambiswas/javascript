// 02 — Microtasks (Promise.then) vs. macrotasks (setTimeout)
//
// Expected output:  A, C, D, E, B
//
// Why:
// After the call stack empties, the event loop does this, over and over:
//   1. Run ALL microtasks (Promise callbacks, queueMicrotask, await continuations) until the queue is empty.
//   2. Run ONE macrotask (setTimeout, setInterval, I/O, UI events).
//   3. Go back to step 1.
// So a resolved promise's .then() always beats a setTimeout(…, 0) that was scheduled earlier.

console.log('A');

setTimeout(() => {
    console.log('B'); // macrotask
}, 0);

new Promise((resolve) => {
    console.log('C'); // executor: sync
    resolve();
}).then(() => {
    console.log('E'); // microtask: runs right after sync code, before any macrotask
});

console.log('D');
