// function reverseInteger(n){
//       let original = n;
//       let reverse = 0;
//      n = Math.abs(n) ;
//     if(n === 0) return "input more than one digit"
//     while( n > 0){
//         let remain = n % 10;
//          reverse = (10 * reverse) + remain;
//         n = Math.trunc(n/10)
//     }
    
//  let limit = Math.pow(2, 31);
//  if(reverse < -limit || reverse > limit) return 0;
//  return(original < 0)? -reverse : reverse;
// }

// console.log(reverseInteger(2346));