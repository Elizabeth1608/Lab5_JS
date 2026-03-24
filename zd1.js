let promise = new Promise(function(resolve, reject) {
resolve(1); // (1) Сразу выполняется resolve со значением 1
            // Промис переходит в состояние fulfilled

setTimeout(() =>  // (2) Таймаут устанавливается, но промис уже выполнен
resolve(2), 1000);  // (3) Этот вызов игнорируется, т.к. промис уже resolved
});
promise.then(console.log);// (4) Выводит 1 - значение, с которым разрешен промис