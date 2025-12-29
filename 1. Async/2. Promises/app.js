// The promise object represents the eventual completion (or faliure) of an asynchronous operation and it's resulting value

// function saveToDB(data){
//     return new Promise((res, rej) => {
//         let internetSpeed = Math.floor(Math.random() * 10) + 1
//         if(internetSpeed > 5) res("Promise resolved successfully")
//         else rej("Promise rejected")
//     })
// }
// saveToDB("Data")
// .then((response) => {
//     console.log(response)
// })
// .catch(err => {
//     console.log(err)
// })

// Promise Chaining 

// function saveToDB(data){
//     return new Promise((res, rej) => {
//         let internetSpeed = Math.floor(Math.random() * 10) + 1
//         if(internetSpeed > 5) res(`${data} Saved`)
//         else rej("Weak internet connection")
//     })
// }
// saveToDB("Data 1")
// .then((response) => {
//     console.log(response)
//     return saveToDB("Data 2")
// })
// .then((responseTwo) => {
//     console.log(responseTwo)
//     return saveToDB("Data 3")
// })
// .then((responseThree) => {
//     console.log(responseThree)
// })
// .catch(err => {
//     console.log("Error :", err)
// })

let h1 = document.querySelector("h1")

function changeColor(color, delay){
    return new Promise((res, rej) => {
        setTimeout(() => {
            h1.style.color = color
            res(`Color changed to ${color}`)
        }, delay)
    })
}
changeColor("red", 1000)
.then((response) => {
    console.log(response)
    return changeColor("green", 1000)
})
.then((res) => {
    console.log(res)
    return changeColor("magenta", 1000)
})
.then(response => {
    console.log(response)
})
.catch(err => {
    console.log(err)
})