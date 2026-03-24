function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function start(c) {
    let name = c[0];
    
    console.log(name + " started the 1 task.");
    await wait(c[1] * 100);
    console.log(name + " moved on to the defense of the 1 task.");
    await wait(c[2] * 100);
    console.log(name + " completed the 1 task.");
    
    console.log(name + " is resting.");
    await wait(500);
    
    console.log(name + " started the 2 task.");
    await wait(c[3] * 100);
    console.log(name + " moved on to the defense of the 2 task.");
    await wait(c[4] * 100);
    console.log(name + " completed the 2 task.");
}

async function interviews(list) {
    await Promise.all([
        start(list[0]),
        start(list[1]),
        start(list[2])
    ]);
}

interviews([
    ['Ivan', 5, 2, 7, 2],
    ['John', 3, 4, 5, 1],
    ['Sophia', 4, 2, 5, 1]
]);