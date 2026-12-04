function calculateFinalPrice(price, discount, tax) {
 let discountAmout = price / 100 * discount;
 let discountedPrice = price - discountAmout;
 let PriceTax = discountedPrice * tax;
 return discountedPrice + PriceTax;
}    

console.log(calculateFinalPrice(3700, 35, 0.2));



function checkAccess(name, password) {
    if (name === "admin" && password === "123456") {
        return "Доступ разрешен";
    } else {
        return "Доступ запрещен";
    }
}

console.log(checkAccess("admin", "123456"));



function getTimeOfDay(time) {
    if (time >= 0 && time <= 5) {
        return "Ночь";
    } else if (time >= 6 && time <= 11) {
        return "Утро";
    } else if (time >= 12 && time <= 17) {
        return "День";
    } else if (time >= 18 && time <= 23) {
        return "Вечер";
    } else {
        return "Некорректное время";
    }
}

console.log(getTimeOfDay(12));



function findFirstEven(start, end) {
    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            return i;
        }
    }
    return "Четных чисел не найдено";
}


console.log(findFirstEven(1, 6));