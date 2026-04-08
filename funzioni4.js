function palindromo (str){
    str = str.replace(/\W/g, "");
    let reverse = str.split("").reverse().join("");
     if (str == reverse){
        return true
     }else {
        return false
     }
    
}
console.log(palindromo("ciao"));
console.log(palindromo("i topi non avevano nipoti"));

