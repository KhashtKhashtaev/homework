function calculateFinalPrice(price, discount, tax) {
 let discountAmout = price / 100 * discount;
 let discountedPrice = price - discountAmout;
 let PriceTax = (discountedPrice / 100 * tax);
 return discountedPrice + PriceTax;
}    

console.log(calculateFinalPrice(5000, 35, 20));



function checkAccess(name, password) {
    if (name === "admin" && password === 123456) {
        return "Доступ разрешен";
    } else {
        return "Доступ запрещен";
    }
}

console.log(checkAccess("admin", 123456));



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
    if (start || end % 2 === 0) {
        return 'четное число';
    } else {
        return 'нечетное число';
    }
   
}


console.log(findFirstEven(2, 1));