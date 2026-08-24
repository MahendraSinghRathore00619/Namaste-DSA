// check palindrome

function isPalindrome(n){
      let original = n;
      let reverse = 0;
      if(n < 0 ) return "not palindrome"
    if(n === 0) return "input more than one digit"
    while( n > 0){
        let remain = n % 10;
         reverse = (10 * reverse) + remain;
        n = Math.trunc(n/10)
    }
    if (reverse === original) {
        return "palindrome"
    } else return "not palindrome"

}

console.log(isPalindrome(11));