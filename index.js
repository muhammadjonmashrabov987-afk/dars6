// 1

// let massiv = [12, 45, 2, 78, 34, 78, 5];

// massiv.sort((a, b) => b - a);

// let tozalanganMassiv = [...new Set(massiv)];

// let natija = tozalanganMassiv[1];

// console.log("2-max son:", natija);





// // 2
// const numbers = [3, 5, 2, 3, 5, 8, 2, 2, 5]; 
// function findMostFrequent(arr) {
//     let counts = {}; 
//     let maxCount = 0; 
//     let result = Infinity; 
//     for (let num of arr) {
//         counts[num] = (counts[num] || 0) + 1;
//     }

//     for (let num in counts) {
//         let count = counts[num];
//         let currentNum = Number(num);
//         if (count > maxCount) {
//             maxCount = count;
//             result = currentNum;
//         } 
//         else if (count === maxCount) {
//             if (currentNum < result) {
//                 result = currentNum;
//             }
//         }
//     }

//     return result;
// }
// console.log("Natija:", findMostFrequent(numbers));