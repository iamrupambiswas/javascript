// 04 — Putting it all together (extra topics: queueMicrotask, process.nextTick, nested tasks)
//
// Try to predict the output before running:  node 04-event-loop-challenge.js
//
// Expected output (Node.js):
//   1 sync start
//   2 async fn body
//   3 sync end
//   4 nextTick
//   5 then
//   6 queueMicrotask
//   7 after await
//   8 timeout 1
//   9 microtask inside timeout
//   10 timeout 2
//
// Rules used:
// - process.nextTick (Node only) has its own queue, drained BEFORE promise microtasks.
// - queueMicrotask(fn) puts fn in the same microtask queue as Promise callbacks. Microtasks run FIFO.
// - The `await` continuation queues when `await` is reached, which is after the two microtasks above were queued.
// - After EACH macrotask, all microtasks are drained. So a microtask queued inside 'timeout 1'
//   runs before 'timeout 2', even though both timeouts were ready at the same time.
// - Danger: a microtask that keeps queueing microtasks blocks the loop forever (timers and rendering never run).

console.log('1 sync start');

setTimeout(() => {
    console.log('8 timeout 1');
    Promise.resolve().then(() => console.log('9 microtask inside timeout'));
}, 0);

setTimeout(() => console.log('10 timeout 2'), 0);

Promise.resolve().then(() => console.log('5 then'));
queueMicrotask(() => console.log('6 queueMicrotask'));
process.nextTick(() => console.log('4 nextTick'));

(async () => {
    console.log('2 async fn body');
    await undefined;
    console.log('7 after await');
})();

console.log('3 sync end');
