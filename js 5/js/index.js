/*const person = {
    name: "Khasht",
    age: 20,
    student: true,
}

console.log(person["name"])
console.log(person.age)
console.log(person.student)


const isEmpty = (obj) => {
    for (const key in obj) {
        return true
    }
    return false
}

console.log(isEmpty(person))


const task = {
    title: "одежда",
    description: "джинсы",
    isCompleted: true,
}



const cloneAndModify = (obj, modifications) => {
    const copy = {...obj, ...modifications}
    for (const copykey in copy) {
        console.log(`${copykey} ${copy[copykey]}`)
    }
    return copy
};

cloneAndModify(task, { isCompleted: false })
*/


const actions = {
    method1: () => {
        console.log("метод 1 вызван")
    },
    method2: () => {
        console.log("метод 2 вызван")
    },
    property: "это не метод"
    
}


const callAllMethods = (myObject) => {
  for (const name in actions) {
    if (typeof actions[name] === "function") {
        actions[name]();
    }
  }
}

callAllMethods(actions);


