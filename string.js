//1st qestions 
// Input:
// "hello world"
// Expected Output:
// "olleh dlrow"
//  Practice: split, map, reverse, join
const reverseEachWordInASentence = (str)=>{



}
let str = "hello world";
let copyStr = str.split(" ");

copyStr.map((items,index)=>{
  let eachString =  copyStr[index];
  let reverseEachString = eachString.split('').reverse().join('');
  copyStr[index] = reverseEachString;

})
console.log(copyStr);

/* 2. Check if two strings are anagrams
Input:
"listen" and "silent"
Expected Output:
true

🔍 Practice: split, sort, join, comparison logic
*/

