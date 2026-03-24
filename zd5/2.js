function readConfig(name, callback) {
    setTimeout(() => {
        console.log('(1) config from ' + name + ' loaded')
        callback()
    }, Math.floor(Math.random() * 1000))
}

function doQuery(statement, callback) {
    setTimeout(() => {
        console.log('(2) SQL query executed: ' + statement)
        callback()
    }, Math.floor(Math.random() * 1000))
}

function httpGet(url, callback) {
    setTimeout(() => {
        console.log('(3) Page retrieved: ' + url)
        callback()
    }, Math.floor(Math.random() * 1000))
}

function readFile(path, callback) {
    setTimeout(() => {
        console.log('(4) Readme file from ' + path + ' loaded')
        callback()
    }, Math.floor(Math.random() * 1000))
}

function readConfigP(name) {
    return new Promise(resolve => readConfig(name, resolve))
}

function doQueryP(statement) {
    return new Promise(resolve => doQuery(statement, resolve))
}

function httpGetP(url) {
    return new Promise(resolve => httpGet(url, resolve))
}

function readFileP(path) {
    return new Promise(resolve => readFile(path, resolve))
}

async function runTask2() {
    console.log('start')
    
    await readConfigP('myConfig')
    await doQueryP('select * from cities')
    await httpGetP('http://google.com')
    await readFileP('README.md')
    
    console.log('It is done!')
    console.log('end')
}

runTask2()