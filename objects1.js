let user = {
    name : "vishal",
    age : "24"
}

console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));

let promise = new Promise(function(resolve,reject){
    resolve("done");
    reject(new Error("..."))
})

async function vishal(val) {
    let temp = await val+1;   
    return temp;
    
}
console.log (vishal(1));