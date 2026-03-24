function f1(x, cb) { setTimeout(() => { let r = x*x; console.log(`f1=${r}`); cb(r); }, Math.random()*500); }
function f2(x, cb) { setTimeout(() => { let r = 2*x; console.log(`f2=${r}`); cb(r); }, Math.random()*500); }
function f3(x, cb) { setTimeout(() => { let r = -2; console.log(`f3=${r}`); cb(r); }, Math.random()*500); }
function f4(x, cb) { setTimeout(() => { let r = x+5; console.log(`f4=${r}`); cb(r); }, Math.random()*500); }
function f5(x, cb) { setTimeout(() => { let r = 3*x; console.log(`f5=${r}`); cb(r); }, Math.random()*500); }
function f6(x, cb) { setTimeout(() => { let r = 10; console.log(`f6=${r}`); cb(r); }, Math.random()*500); }

function f1P(x) { return new Promise(resolve => f1(x, resolve)) }
function f2P(x) { return new Promise(resolve => f2(x, resolve)) }
function f3P(x) { return new Promise(resolve => f3(x, resolve)) }
function f4P(x) { return new Promise(resolve => f4(x, resolve)) }
function f5P(x) { return new Promise(resolve => f5(x, resolve)) }
function f6P(x) { return new Promise(resolve => f6(x, resolve)) }

async function runTask3(n, x) {
    console.log(`\nn=${n}, x=${x}`)
    let sum = 0
    
    for (let i = 1; i <= n; i++) {
        let result
        if (i === 1) result = await f1P(x)
        else if (i === 2) result = await f2P(x)
        else if (i === 3) result = await f3P(x)
        else if (i === 4) result = await f4P(x)
        else if (i === 5) result = await f5P(x)
        else if (i === 6) result = await f6P(x)
        
        sum += result
        console.log(`промежуточно: ${sum}`)
    }
    
    console.log(`Ответ: ${sum}`)
}

setTimeout(() => {
    runTask3(2, 3)
    setTimeout(() => runTask3(4, 3), 4000)
    setTimeout(() => runTask3(6, 3), 8000)
}, 3000)