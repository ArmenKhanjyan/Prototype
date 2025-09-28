//////////////////////////////////////////
///////////////Object.create////////////////////
//////////////////////////////////////////
const animal = {
    eats:true
}
if(!Object.create1) {
Object.create1 = function(proto) {
      function Foo() {}
      Foo.prototype = proto;
      return new Foo();
};
}

const rabbit = Object.create(animal);
console.log(rabbit.eats); 
//////////////////////////////////////////
////////////GroupBy///////////////////////
////////////////////////////////////////////

function GroupBy1c(array,keySelector) {
       let result = {};
       for(item of array) {
        const key = keySelector(item)
           if(!result[key]) {
                result[key] = [];
          }
    result[key].push(item)
 }
 return result;
}


