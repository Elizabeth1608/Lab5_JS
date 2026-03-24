function sumWithDelay(a, b) {
    return new Promise((resolve, reject) => {
        
        if (typeof a !== 'number' || typeof b !== 'number') {
            reject('Ошибка: аргументы должны быть числами')
            return
        }
        
        let count = 0
        let sum = a
        
        console.log(`Старт: a=${a}, b=${b}`)
        
        let timer = setInterval(() => {
            count++
            sum = sum + b
            
            console.log(`Вызов ${count}: сумма = ${sum}`)
            
            if (count === 5) {
                clearInterval(timer)
                resolve(`Финальная сумма: ${sum}`)
            }
        }, 2000)
    })
}

console.log('Числа:')
sumWithDelay(2, 3)
    .then(result => console.log(result))
    .catch(error => console.log(error))

setTimeout(() => {
    console.log('\nОшибка - строка:')
    sumWithDelay(2, 'три')
        .then(result => console.log(result))
        .catch(error => console.log(error))
}, 12000)

setTimeout(() => {
    console.log('\nОшибка - undefined:')
    sumWithDelay(2)
        .then(result => console.log(result))
        .catch(error => console.log(error))
}, 14000)