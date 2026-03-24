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

async function runTask4(a, b) {
    try {
        const result = await sumWithDelay(a, b)
        console.log(result)
    } catch (error) {
        console.log(error)
    }
}

setTimeout(() => {
   
    console.log('1. Успешный вызов:')
    runTask4(2, 3)
    
    setTimeout(() => {
        console.log('\n2. Вызов с ошибкой (строка):')
        runTask4(2, 'три')
    }, 12000)
    
    setTimeout(() => {
        console.log('\n3. Вызов с ошибкой (undefined):')
        runTask4(2)
    }, 14000)
    
}, 16000)