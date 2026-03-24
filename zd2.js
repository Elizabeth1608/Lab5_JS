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

// промисификация
function readConfigP(name) {
    return new Promise(resolve => {
        readConfig(name, resolve)
    })
}

function doQueryP(statement) {
    return new Promise(resolve => {
        doQuery(statement, resolve)
    })
}

function httpGetP(url) {
    return new Promise(resolve => {
        httpGet(url, resolve)
    })
}

function readFileP(path) {
    return new Promise(resolve => {
        readFile(path, resolve)
    })
}

console.log('start')

readConfigP('myConfig')
    .then(() => doQueryP('select * from cities'))
    .then(() => httpGetP('http://google.com'))
    .then(() => readFileP('README.md'))
    .then(() => {
        console.log('It is done!')
        console.log('end')
    })