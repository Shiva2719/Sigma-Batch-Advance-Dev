// How to access json data

// Json.parse() To parse a string data into a json object
// Json.stringify() To parse a js object data into JSON

// let jsonObj = '{"name" : "Shiva", "age": "19", "fvrtColor" : "Black"}'

// let readableJson = JSON.parse(jsonObj) -> json data to js object
// console.log(readableJson)

// let Obj = {
//     name : "Shiva",
//     age : 19,
//     fvrtColor : "Black"
// }
// let jsonObj = JSON.stringify(Obj)  //-> js object to json data
// console.log(jsonObj)

// Testing Api requests
// Postman

// HTTP VERBS

// examples
// GET
// POST
// DELETE

// Status Code

// examples
// 200 - OK
// 404 - Not Found
// 400 - Bad Request
// 500 - Internal Server

// let url = 'https://randomuser.me/api/'
// fetch(url)

// .then((rawData) => {
//     return rawData.json()
// })
// .then((response) => {
//     console.log(response)
// })
// .catch((err) => {
//     console.log(err)
// })

// Using fetch with async await

// let url = "https://randomuser.me/api/";
// async function fetchSomething() {
//   try {
//     let urlToBeFetched = await fetch(url);
//     let data = await urlToBeFetched.json();
//     console.log(data);
//   } catch (err) {
//     console.log("Something went wrong", err);
//   }
// }

// fetchSomething();

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++ axios ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// let btn = document.querySelector("button");
// let para = document.querySelector("#result");
// btn.addEventListener("click", async () => {
//   para.textContent = await getFacts();
// });

// async function getFacts() {
//   try {
//     let urlToBeFetched = await axios.get("https://catfact.ninja/fact");
//     return urlToBeFetched.data.fact;
//   } catch (err) {
//     console.log(err);
//   }
// }

// Axios sending headers

// const url = "https://icanhazdadjoke.com/";

// async function getJokes() {
//   try {
//     const config = {
//       headers: {
//         Accept: "application/json",
//       },
//     };
//     let response = await axios.get(url, config);
//     console.log(response.data);
//   } catch (err) {
//     console.log(err);
//   }
// }
// getJokes();

// Axios updating Query Strings

let url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");
let list = document.querySelector("#result");
let input = document.querySelector("input");

btn.addEventListener("click", async () => {
  let country = input.value;
  let colArr = await getColleges(country);
  show(colArr);
});

function show(colArr) {
  list.textContent = "";
  for (const college of colArr) {
    let li = document.createElement("li");
    li.textContent = college.name;
    list.appendChild(li);
  }
}

let country = "India";
async function getColleges(country) {
  try {
    let response = await axios.get(url + country);
    return response.data;
  } catch (err) {
    return [];
  }
}
