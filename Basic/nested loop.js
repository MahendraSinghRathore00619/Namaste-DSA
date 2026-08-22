// star pattern

let n = 6;

// for (let i = 0; i < n; i++){
//     let row = "";
//     for(let j = 0; j < n; j++){
//         row += "*";
//     }
//     console.log(row);

// } 

// for (let i = 0; i < n; i++){
//     let row = "";
//     for(let j = 0; j <= i; j++){
//         row += "*";
//     }
//     console.log(row);

// } 

// for (let i = 0; i < n; i++){
//     let count = 0
//     let row = " ";
//     for(let j = 0; j <= i; j++){
//         count++
//         row += count;
//     }
//     console.log(row); 

// } 

//    let count = 0
// for (let i = 0; i < n; i++){

//     let row = " ";
//     count++;
//     for(let j = 0; j <= i; j++){

//         row += count;
//     }
//     console.log(row);

// } 

//   for (let i = 0; i <= n; i++){
//     let count = 0
//     let row = " ";
//     for(let j = 0; j <= n - i; j++){
//         count++
//         row += count;
//     }
//     console.log(row); 

// } 

//  for (let i = 0; i < n; i++){
//     let row = "";
//     for(let j = 0; j <= n -(i + 1); j++){
//         row += " ";
//     }

//     for(let k = 0; k < i + 1; k++){
//         row += "*";
//     }
//     console.log(row);

// } 

// for (let i = 0; i < n; i++) {
//     let row = "";
//     let toggle = 1;
//     for (let j = 0; j < i + 1; j++) {
//         row += toggle;
//         if (toggle == 1) {
//             toggle = 0

//         } 
//         else {
//             toggle = 1;
//         }


       
//     }

//  console.log(row);

// }

let toggle = 1;
for (let i = 0; i < n; i++) {
    let row = "";
    
    for (let j = 0; j < i + 1; j++) {
        row += toggle;
        if (toggle == 1) {
            toggle = 0

        } 
        else {
            toggle = 1;
        }


       
    }

 console.log(row);

}
