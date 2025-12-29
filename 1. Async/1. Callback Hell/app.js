// Callback hell

// let h1 = document.querySelector("h1");

// setTimeout(() => {
//     h1.style.color = "green"
// }, 1000)
// setTimeout(() => {
//     h1.style.color = "blue"
// }, 2000)
// setTimeout(() => {
//     h1.style.color = "orange"
// }, 3000)

// function changeColor(color, delay, nextColor) {
//   setTimeout(() => {
//     h1.style.color = color;
//     if(nextColor) nextColor();
//   }, delay);
// }
// changeColor("green", 1000, () => {
//     changeColor("blue", 1000, () => {
//         changeColor("red", 1000, () => {
//             changeColor("magenta", 1000,)
//         })
//     })
// })


// function saveToDB(data, success, failure) {
//   let internetSpeed = Math.floor(Math.random() * 10 + 1);
//   console.log(internetSpeed);
//   if (internetSpeed > 5) success();
//   else failure();
// }
// saveToDB(
//   "Data Example",
//   () => {
//     console.log("Success: Data is saved succefully");
//     saveToDB(
//       "Data Example 2",
//       () => {
//         console.log("Success 2 : Data again saved successfully");
//         saveToDB(
//           "Data 3",
//           () => {
//             console.log("Success 3 : Data again saved successfully");
//           },
//           () => {
//             console.log("Failure 3 : Can't be saved another issue occur");
//           }
//         );
//       },
//       () => {
//         console.log("Faliure2 : Can't be saved another issue");
//       }
//     );
//   },
//   () => {
//     console.log("Faliure : can't be saved data");
//   }
// );

// To save us from call back hell promise are comes into action 

// Same work using Promises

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