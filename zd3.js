function f1(x, cb) { setTimeout(() => { let r = x*x; console.log(`f1=${r}`); cb(r); }, Math.random()*500); }
function f2(x, cb) { setTimeout(() => { let r = 2*x; console.log(`f2=${r}`); cb(r); }, Math.random()*500); }
function f3(x, cb) { setTimeout(() => { let r = -2; console.log(`f3=${r}`); cb(r); }, Math.random()*500); }
function f4(x, cb) { setTimeout(() => { let r = x+5; console.log(`f4=${r}`); cb(r); }, Math.random()*500); }
function f5(x, cb) { setTimeout(() => { let r = 3*x; console.log(`f5=${r}`); cb(r); }, Math.random()*500); }
function f6(x, cb) { setTimeout(() => { let r = 10; console.log(`f6=${r}`); cb(r); }, Math.random()*500); }

function f1P(x) {
    return new Promise(resolve => {
        f1(x, resolve)
    })
}

function f2P(x) {
    return new Promise(resolve => {
        f2(x, resolve)
    })
}

function f3P(x) {
    return new Promise(resolve => {
        f3(x, resolve)
    })
}

function f4P(x) {
    return new Promise(resolve => {
        f4(x, resolve)
    })
}

function f5P(x) {
    return new Promise(resolve => {
        f5(x, resolve)
    })
}

function f6P(x) {
    return new Promise(resolve => {
        f6(x, resolve)
    })
}

function runTask3(n, x) {
    console.log(`\nn=${n}, x=${x}`)
    let sum = 0
    
    let promise = Promise.resolve()
    
    for (let i = 1; i <= n; i++) {
        if (i === 1) {
            promise = promise
                .then(() => f1P(x))
                .then(r => { sum += r; console.log(`промежуточно: ${sum}`); return sum })
        } else if (i === 2) {
            promise = promise
                .then(() => f2P(x))
                .then(r => { sum += r; console.log(`промежуточно: ${sum}`); return sum })
        } else if (i === 3) {
            promise = promise
                .then(() => f3P(x))
                .then(r => { sum += r; console.log(`промежуточно: ${sum}`); return sum })
        } else if (i === 4) {
            promise = promise
                .then(() => f4P(x))
                .then(r => { sum += r; console.log(`промежуточно: ${sum}`); return sum })
        } else if (i === 5) {
            promise = promise
                .then(() => f5P(x))
                .then(r => { sum += r; console.log(`промежуточно: ${sum}`); return sum })
        } else if (i === 6) {
            promise = promise
                .then(() => f6P(x))
                .then(r => { sum += r; console.log(`промежуточно: ${sum}`); return sum })
        }
    }
    
    promise.then(() => {
    console.log(`Ответ: ${sum}`)
    })
}

runTask3(2, 3)
setTimeout(() => runTask3(4, 3), 3000)
setTimeout(() => runTask3(6, 3), 6000)