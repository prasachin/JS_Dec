// // console.log('1');
// // console.log('2');

// console.log(c);
// // console.log(z);
// var a = 10;
// // const a = 10;
// var b = 30;
// let c = 50;

// // console.log(b);
// // multiply(a, b);
// // console.log(multiply(a, b));

// function multiply(x, y) {
//   var product = x * y;
//   //   console.log(product);
//   //   return product;
//   console.log(product);
// }

// // var result = multiply(a, b);
// // console.log(result);
// console.log("product");

// function x(){
//   var a = 20;
// }

// x();

// var a = 10 ;
// console.log(a);

// function outer() {
//   var a = 10;
//   function inner(b) {
//     return a + b;
//   }
//   return inner;
// }

// var addMd = outer();

// var res = addMd(20);
// console.log(res);

// let a = 10;
// let b = a;
// b = 30;
// console.log(typeof a);
// console.log(b);

// let a = { x: 10 }; // {dfjgbhfdgdfi_X: 30}
// let b = a;

// b.x = 30;
// console.log(a.x);
// console.log(b.x);

// let a = [1, 2, 3, "Sachin", { x: 10 }];
// let a = new Date();
// let a = new Set();
// let a = new Map();
// console.log(typeof a);
// let a = null;

// console.log(Array.isArray(a));

// let a = new Array(10);
// console.log(a.length);

// let a = [1, 2, 3, "sachin", "rohit"];

// // console.log(a[4]);
// console.log(a[a.length - 1]);
// let a = [1, 2, 3, 4, 5];

// console.log(a);
// // a.push(6); // O(1)
// // a.unshift(0); // O(n) --> n is size of the array
// // a.pop();   O(1)
// // a.shift(); O(n) --> n is size of the array

// let deleted = a.splice(2, 3, 6, 8, 10, 1000000);

// console.log(a);
// console.log(deleted);

// let a = [5, 7, 3, 4, 1];

// console.log(a);
// let subArray = a.slice(1, 5);
// // console.log(a);
// console.log(subArray);

// function compare(elem1, elem2){
//     // return elem1 - elem2 ;
//     return elem2 - elem1 ;
// }
// a.sort(compare);
// console.log(a);

// let a = [5, 7, 3, 4, 1];

// for (let i = 0; i < a.length; i++) {
//   console.log(`Element ${a[i]} is at index ${i}`);
// }

// let i = 0;
// while (i < a.length) {
//   console.log(`Element ${a[i]} is at index ${i}`);
//   i++;
// }

// do {
//   console.log(`Element ${a[i]} is at index ${i}`);
//   i++;
// } while (i < a.length);

// let a = [5, 7, 3, 4, 1, 6];

// function callMe(value, index) {
//   //   console.log(`Element ${value} is at index ${index}`);
// //    return "Sachin";
//     // return 2 * value ;
//     // let isOdd = value % 2;
//     // return 0;
// }

// function callMe(prev, curr, index) {
//   // console.log(prev, curr, index);
// //   if (index === 5) return 90;
// //   return 98;
//     let sum = prev + curr ;
//     return sum ;
// }

// let resForEach = a.forEach(callMe);
// let resMap = a.map(callMe);
// let filteredArray = a.filter(callMe);
// let result = a.reduce(callMe, 0);

// console.log(resForEach);
// console.log(resMap);
// console.log(a)
// console.log(filteredArray);
// console.log(result);

// let str = "string";
// let name = 8457486785;
// console.log(str);
// // str[0] = 'S';
// str = str[0].toUpperCase() + str.slice(1);
// console.log(str);
// let str = 'str';
// let str = `str ${name}`;

// let str = new String("I am a string");

// console.log(str);

// let str = "I am a string";

// console.log(str.length);
// console.log(str.includes("amt"));
// console.log(str.indexOf('strt'));
// let res = str.split(' ');

// console.log(res);

// let str2 = res.join(' ');
// console.log(str2);

// let obj = { name: "Rohit", address: { city: "Indore", pin: "1234456" } };
// console.log(obj);
// console.log(typeof obj);
// function Object() {
//   this.name = "Not defined";
// }
// let obj = new Object();
// console.log(obj);

// function Animal(name, age) {
//   this.hasForlegs = true;
//   this.name = name;
//   this.age = age;
// }
// let dog = new Animal("dog", 2);
// let cat = new Animal("cat", 1);
// console.log(dog,cat);

// class Animal {
//   constructor(name, age) {
//     this.hasFourlegs = true;
//     this.name = name;
//     this.age = age;
//   }
// }

// let dog = new Animal("dog", 2);
// let cat = new Animal("cat", 1);

// console.log(dog, cat);

// let obj = { name: "Rohit", address: "Indore", age: 21 };

// console.log(obj.address)
// console.log(obj["address"], obj["age"], obj["dfgdfg"]);
// console.log(Object.keys(obj))
// console.log(obj);
// obj.password = "123445";
// obj['password'] = "12345";

// delete obj.age;

// console.log(obj);
// let obj = { name: "Rohit", address: "Indore", age: 21 };

// console.log(Object.getOwnPropertyDescriptor(obj, "name"));

// Object.defineProperty(obj, "password", {
//   value: "12345",
//   writable: true,
//   enumerable: true,
//   configurable: false,
// });

// // console.log(obj.password);
// console.log(obj);
// // obj.password = "New password";
// delete obj.password;
// // console.log(Object.keys(obj));
// console.log(obj);

// let obj = { name: "Rohit", address: "Indore", age: 21 };

// Object.freeze(obj);
// Object.seal(obj);
// console.log(obj);

// // obj.age = 25;
// delete obj.age;

// console.log(obj)