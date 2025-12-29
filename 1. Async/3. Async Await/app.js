// async function greetMe(){
//     return "Hello" //returns promise
// }
// console.log(greetMe())

// async function someFunc(){
//     let randomNum = Math.floor(Math.random() * 10 + 1)
//     console.log(randomNum)
//     if(randomNum > 5) return `Promise resolved`
//     else throw new Error `Promise is rejected`
// }
// someFunc()
// .then((res) => {
//     console.log(res)
// })
// .catch(err => {
//     console.log(err)
// })

let h1 = document.querySelector("h1");

function changeColor(color, delay) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      let randomNum = Math.floor(Math.random() * 10) + 1;
      if (randomNum < 5) {
        rej("Error caught");
      }
      h1.style.color = color;
      console.log(`Color changed to ${color}`);
      res(`Color changed to ${color}`);
    }, delay);
  });
}

async function helperFunc() {
  try {
    await changeColor("red", 1000);
    await changeColor("green", 1000);
    await changeColor("blue", 1000);
    await changeColor("orange", 1000);
  } catch (err) {
    console.log(err);
  }
  let a = 10;
  console.log(a);
}

helperFunc();
