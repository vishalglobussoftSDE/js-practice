const a = new String("hello world");
const b = String("hello world");
if(b === "hello world"){
    // console.log(true);
} 
else{
    // console.log((false));
}
// console.log(`beacuse type of a is ${typeof(b)}`);


const fruits = [];
fruits.push("banana", "apple", "peach");
// console.log(fruits.length); // 3
// console.log(fruits[5]); // 'mango'
// console.log(Object.keys(fruits)); // ['0', '1', '2', '5']
// console.log(fruits.length); // 6

let user = {
    name : "chapri",
    age : 69,
    isAdmin : true 
};
// // delete user.name;
// console.log(user.name);//undefined after deletation
// console.log(user.age);

let obj = {
  0: "test" // same as "0": "test"
};
// console.log(obj.name);
// console.log("name" in user);
// console.log("wx" in user);

// let codes = {
//   "49": "Germany",
//   "41": "Switzerland",
//   "44": "Great Britain",
//   // ..,
//   "1": "USA"
// };

// for (let code in codes) {
//   console.log(codes[code]); // 1, 41, 44, 49
// }
// let menu = {
//   width: 200,
//   height: 300,
//   title: "My menu"
// };
// const multiplyNumeric = (obj1)=>{
//     for(let code in menu){
//         if(typeof menu[code] == 'number'){
//         menu[code] *=2 
//         } 
//     }
// }

// multiplyNumeric(menu);
// console.log(menu);
let message = "i hate u";
let copyMessage  = message;

message+= "kidding";

console.log(copyMessage)
console.log(message)

let copyUser = user;
copyUser.name = "chaman"
console.log(user);

const str = "vishal and vishal";
console.log(str.toUpperCase());
let n = 1.234566
console.log(n.toFixed(10)); // fixed no after decimal..

console.log(NaN == NaN); //false har bar  unique so never be the same
console.log(Math.random());
str[0] = 'B';
console.log(str[0]);
console.log(str.slice(0,6));
console.log(str.slice(0,3));

let name = "vishal";
let sortedName = name.split('').sort().join('');
