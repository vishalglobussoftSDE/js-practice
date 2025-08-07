
const sumInput = () => {
    // let arr = [];
    // let sum = 0;
    // while (true) {
    //     const input = prompt("Enter a number:");
    //     if (input === null || input.trim() === "" || isNaN(input)) break;
    //     arr.push(Number(input));
    // }
    // for (let num of arr) {
    //     sum += num;
    // }
    // return sum;
};

const getMaxSubSum = (values)=>{
    let maxiSum = 0;
    let tempSum = 0;
    for(let i of values){
        tempSum+=i;
        maxiSum = Math.max(maxiSum,tempSum);
        if(tempSum < 0){
            tempSum = 0;
        }
    }

    return maxiSum;
}

console.log(`output is ${sumInput()}`);


let fruits = ["Apple", "Orange", "Pear"]; //1)
let copyFruits = fruits; //2
copyFruits.push("new fruite");
console.log(fruits);
fruits.unshift("adding fruite to front");
console.log(fruits === copyFruits);
let nums = [1,2,3,4,5,6]; //3
console.log(typeof(nums));
console.log(typeof(String(nums)));
console.log(typeof(Array(nums)));
console.log(Array.isArray(String(nums)));
console.log(nums + 10);
let a1 = [];
let a2 = [];
console.log(a1 === a2);
let styles = ["Jazz" , "Blues"]; //4
styles.push("Rock-n-Roll");
styles[1] = "Classics";
styles.shift();
styles.unshift("Raggae");
styles.unshift("Rap")
console.log(styles)
styles.push(function(){
    console.log(this)
})
const values = [1, -2, 3, 4, -9, 6]
console.log("before delele" , values);
delete values[1];
console.log(values.length);
console.log("after delete" , values)
console.log(values[1]);
// let maxiSum = getMaxSubSum(values);
// console.log(`maxi sum subarray : ${maxiSum}`);
values.forEach(function(item, index ,array){
    console.log(`idx ${index} pe ${item} ye value padi hai in array ${array}`);
})
const str = "The quick brown fox jumps over the lazy dog.";
const words = str.split(" ");
console.log(words);
console.log(typeof(words));
console.log(Array.isArray(words));
const chars = words[1].split("");
console.log(chars[0]);
//splice
const myFish = ["angel", "clown", "mandarin", "sturgeon"];
// const removed = myFish.splice(0, 0, "starting");
// console.log(myFish)
// myFish is ["angel", "clown", "drum", "mandarin", "sturgeon"]
// removed is [], no elements removed

// const mapped = myFish.map((x) => x + "bobo");
// function showName(firstName, lastName, ...titles) {
//   console.log( firstName + " " +  titles + " "+ lastName );
//   console.log(titles[0])
//   console.log(titles[1])

// }

// showName("Julius", "Caesar", "Consul", "Imperator");

console.log(`before sort ` , myFish);
myFish.sort()
console.log(`after sort ` ,myFish)
