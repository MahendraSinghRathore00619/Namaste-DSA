// Write a function that searches for an element in an array and returns the index, if the element is not present then just return -1


//  

// console.log(searchElement(arr, 14))

//Write a function that returns the number of negative numbers in an  array

// let arr = [1, 2, -3, 4, 5, -7, -5, -6]

// function searchNegative(arr){
//      let count = 0;
//     for (let i = 0; i < arr.length; i++){
        
//       if(arr[i] < 0) count++;
//     }
//     return count;
// }

// console.log(searchNegative(arr));

// Write a function that returns the largest number in an array

let arr = [3, 6, 12, 37, 48, 29, 54, 78, 78, 33, 47];
// let largest = -Infinity;

// function findLargest(arr){
//     for (let i = 0; i < arr.length; i++){
//         if(arr[i] > largest){
//             largest = arr[i];
//         }
//     }
//     return largest 
// }

// console.log(findLargest(arr));

// Find Second largest

function findSecondLargest(arr){
    let firstLargest = -Infinity
    let secondLargest = -Infinity
   if(arr.length < 2 ) return "There are not enough element to check second"
    for (let i = 0; i < arr.length; i++){
        if(arr[i] > firstLargest){
            secondLargest = firstLargest;
            firstLargest = arr[i];
        } else
        if (arr[i] > secondLargest && arr[i] != firstLargest){
            secondLargest = arr[i];
        }
    }

    return secondLargest;
}

console.log(findSecondLargest(arr))