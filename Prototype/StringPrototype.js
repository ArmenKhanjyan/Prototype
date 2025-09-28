// /////////////////////////////////////////
// // Split()///////////////////////////////
///////////////////////////////////////
if (!String.prototype.split1) {
String.prototype.split1 = function(sepator) {
    let result = [];

    if(sepator === "") {
          for(let i = 0;i < this.length;++i) {
              result.push(this[i]);           
          }
          return result
    }

    let currentWord = ""
    for(let i = 0;i < this.length;++i ) {
        if(this[i] !== sepator) {
            currentWord += this[i] 
       
         } else {
             result.push(currentWord)
             currentWord = " "
         }
    }
    result.push(currentWord)
    return result
   }
}
let str = "Hello World"
console.log(str.split(" "))

/////////////////////////////////////////////////////
//////////////padEnd////////////////////////////
////////////////////////////////////////////////////
if (!String.prototype.padEnd1) {
String.prototype.padEnd1 = function(targetLength,padstring) {
    if(targetLength <= this.length) {
        return this            
    } 
    let tmp = this;
    let result = "";
    for(let i = 0;i < targetLength;++i) { 
           tmp += padstring;
  }
  return tmp.slice(0,targetLength)

//    for(let j = 0;j < targetLength;++j) {
//        result += tmp[j];
//    }
//       return result
 }
}
let str1 = "Hello"
console.log(str1.padEnd1(6, "*")) //→ "abc---"
////////////////////////////////////////////////////
///////////////////Trim/////////////////////////////
///////////////////////////////////////////////////
if (!String.prototype.trim1) {
String.prototype.trim1 = function() {
  
    let startIndex = 0;
    let endIndex = this.length - 1;
   for(let i = 0;i < this.length;++i) {
    if(this[i] !== " " && this[i] !== '\t'&& this[i] !== '\n' && this[i] !== '\r') {
           startIndex = i
           break;
     }
   }
   for(let i = this.length - 1;i >= 0;--i) {
    if(this[i] !== " " && this[i] !== '\t'&& this[i] !== '\n' && this[i] !== '\r') {
          endIndex = i;
          break;
    }
   }
   return this.slice(startIndex,endIndex + 1);
 }
}
const str2 = " H ello World ";
console.log(str2.trim1());

