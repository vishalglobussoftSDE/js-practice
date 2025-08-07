const ucFirst = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
};

const checkSpam = (str)=>{
    let temp  = str.toLowerCase();
    if(temp.includes("viagra") || temp.includes("xxx")){
        return true;
    }
    return false;

}

const truncate = (str, maxlen) => {
    if (maxlen >= str.length) {
        return str;
    }
    const tempStr = str.slice(0, maxlen - 1) + '...';
    return tempStr;
};

const extractCurrencyValue = (str)=>{
    const idxOfNo = str.indexOf(!isNaN);
    // return str.slice(1);
    return str.slice(idxOfNo);

}




const name = ucFirst("john");
console.log(name); // Output: John
console.log(checkSpam('bua a ViAgRA now'));
console.log(checkSpam('free xxxxx'));
console.log(checkSpam("innocent rabbit"));
console.log(truncate("What I'd like to tell on this topic is:", 20))
console.log(truncate("Hi everyone!", 20));
console.log(extractCurrencyValue('$120'));

