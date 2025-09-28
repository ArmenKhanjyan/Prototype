
// //////////////////////////////////////////////
// ////////////////MAP//////////////////////////
// /////////////////////////////////////////////
// if (!Array.prototype.map1) {
// Array.prototype.map1 = function(callback) {
//     let result = [];
//      for (let i = 0; i < this.length; ++i) {
//         if (i in this) {
//             result[i] = callback(this[i], i, this);
            
//         }
//     }
//     return result;
//   }
// }

// let arr = [2,4,6,8,10];
// let res1 = arr.map(function(x) {
//     return x * 2;

// })
// console.log(res1);
// //////////////////////////////////////////////
// ////////////////Reduce//////////////////////////
// /////////////////////////////////////////////
// if (!Array.prototype.reduce1) {
// Array.prototype.reduce1 = function(callback,initeValue) {
//     let acc = initeValue;
//     let startIndex = 0;
//     if(acc = undefined) {
//         acc = this[0];
//         startIndex = 1
//     }
//     for(let i = startIndex;i < this.length;++i) {
//        acc = callback(acc,this[i],i,this)
//     }
//     return acc;
//  }
// }
// let res = arr.reduce1((acc,val)=> acc * val,0)
// console.log(res)
// //////////////////////////////////////////////////////////
// ////////////////////Every/////////////////////////////////
// //////////////////////////////////////////////////////////
// if (!Array.prototype.every1) {
// Array.prototype.every1 = function(callback) {
//     for(let i = 0;i < this.length;++i) {
//         if(!callback(this[i],i,this)) {
//             return false;
//         }
//     }
//     return true;
//   }
// }
// let res2 = arr.every1(function(n){
//    return n % 2 === 0
// }); 
// console.log(res2);

// /////////////////////////////////////////////////
// //////////////////Some///////////////////////////
// ////////////////////////
// if (!Array.prototype.some1) {
// Array.prototype.some1 = function(callback) {
//        for(let i = 0;i < this.length;++i) {
//         if(callback(this[i],i,this)) {
//                return true;
//         }

//        }
//        return false;
//   } 
// }
// let res3 = arr.some1(function(n){
//    return n % 2 === 0
// });
// console.log(res3);
// ////////////////////////////////////////////
// //////////////////includes//////////////////
// ///////////////////////////////////////////
// if (!Array.prototype.includes1) {
// Array.prototype.includes1 = function(Value) {
//         for(let i = 0;i < this.length;++i) {
//             if(this[i] === Value) {
//                 return true;
//             }
//         }
//         return false;
//   }
// }
// let color = ["red","blue","white"];
// console.log(color.includes1("red"))
// //////////////////////////////////////////
// ////////////////findlndex/////////////////
// ///////////////////////////////////////////
// if (!Array.prototype.findIndex1) {
// Array.prototype.findIndex1 = function(callback) {
//          for(let i = 0;i < this.length;++i) {
//             if(callback(this[i],i,this)) {
//                 return i;
//             }
//          }
//          return -1
//   }
// }
// let res4 = arr.findIndex1(function(age) {
//              return age > 7;
// });
// console.log(res4);

// /////////////////////////////////////////////////////
// //////////////////////flat///////////////////////////
// /////////////////////////////////////////////////////
// if (!Array.prototype.flat1) {
// Array.prototype.flat1 = function() {
//     let result = [];
//     for (let i = 0; i < this.length; i++) {
//         if (Array.isArray(this[i])) {
//             for (let j = 0; j < this[i].length; j++) {
//                 result.push(this[i][j]);
//             }
//         } else {
//             result.push(this[i]);
//         }
//     }
//     return result;
//  }
// }

// let arr1 = [1, 2, [3, 4], 5];
// console.log(arr1.flat1()); 
// ////////////////////////////////////////////////
// ////////////////Array.from///////////////////
// /////////////////////////////////////////////
// if (!Array.from1) {
// Array.from1 = function(arraylike,mapFn) {
//     let result = [];
//     for(let i = 0;i < arraylike.length;++i) {
//        let val = arraylike[i];
//        if(mapFn) {
//         val = mapFn(val,i);
//        }
//        result.push(val)
//     }
//     return result
//  }
// }
// console.log(Array.from1("hello")); 

// /////////////////////////////////////////
// ///////////////Array.isArray////////////
// ////////////////////////////////////////




// if (!Array.isArray1) {
// Array.isArray1 = function(val) {
//        if(Object.prototype.toString.call(val) === "[object Array]") {
//         return true;
//        }
//        return false;
//     }
// }
// console.log(Array.isArray1([1, 2, 3]));
// console.log(Array.isArray("hello"))



// if(array.prototype.map) {
    
// }

