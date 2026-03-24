async function wait() {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return 10;
}

function f() {
  
    wait().then(result => {
        console.log('Результат:', result); 
        
    }).catch(error => {
        console.log('Ошибка:', error);
    });
    
    console.log('Это выполнится сразу, не дожидаясь wait()');
}

f();
console.log('Код после вызова f()');