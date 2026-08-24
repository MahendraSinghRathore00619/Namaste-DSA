//Write  a function that returns the count of digits in a number


function countDigits(n){
    let count = 0;
    if(n === 0) return 1;
      n = Math.abs(n)
   while(n > 0){
     n = Math.trunc(n/10)
    count++
   }
   return count;
}

console.log(countDigits(-245)); 