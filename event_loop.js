// console.log("console.log 1")
// process.nextTick(() => console.log("this is process.tick 1"))
// console.log("console.log 2")

Promise.resolve().then(() => console.log("this is promise.resolve 1"))
process.nextTick(() => console.log("this is process.next 1"))