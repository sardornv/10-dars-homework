// 1-masala
// Berilgan arrayga bitta qiymat qoâ€˜shing.
// Foydalanish: push()



// const num = [ 1, 2 , 3 , 4 , 5 ]

// function addToEnd(arr, value){
//     arr.push(value);
//     console.log(arr);
// }

// addToEnd(num, 6)



// 2-masala
// Arrayning oxirgi elementini olib tashlang.
// Foydalanish: pop()



// const numbers = [ 1, 2, 3, 4, 5 ]

// function removeLast(arr){
//     arr.pop();
//     console.log(arr);
// }

// removeLast(numbers)



// 3-masala
// Array boshiga yangi element qoâ€˜shing.
// Foydalanish: unshift()


// const num = [ 1, 2, 3, 4 ]

// function addToStart(arr, value){
//     arr.unshift(value);
//     console.log(arr);
// }

// addToStart(num, 0)



// 4-masala
// Arrayning birinchi elementini olib tashlang.
// Foydalanish: shift()



// const num = [ 1, 2, 3, 4 ]

// function addToStart(arr,){
//     arr.shift();
//     console.log(arr);
// }

// addToStart(num)



// 5-masala
// Stringdagi boâ€˜sh joylarni olib tashlang.
// Foydalanish: trim()



// function cleanString(str){
//     console.log(str.trim().length);
// }

// cleanString("Salom     ")



// 6-masala
// Berilgan string katta harflarga oâ€˜tkazilsin.
// Foydalanish: toUpperCase()



// function shout(str){
//     console.log(str.toUpperCase());
// }

// shout("salom")



// 7-masala
// Massivda qiymat bor-yoâ€˜qligini tekshiring.
// Foydalanish: includes()



// const name = "Sardor"

// function hasValue(arr){
//     console.log(arr.includes("Sardor"));
// }

// hasValue(name)



// 8-masala
// Berilgan soâ€˜z "a" harfi bilan boshlanishini tekshiring.
// Foydalanish: startsWith()



// function startsWithA(str){
//     console.log(str.startsWith("a"));
// }

// startsWithA("alik")



// const fruit = ["apple", "banana", "melon"]

// function containsApple(arr){
//     console.log(arr.includes("apple"));
// }

// containsApple(fruit)



// 10-masala
// Object ichidagi barcha kalitlarni arrayga aylantiring.
// Foydalanish: Object.keys()



// const num = {
//     one: 1,
//     two: 2,
//     three: 3,
// }

// function getKeys(obj){
//     console.log(Object.keys(obj));
// }

// getKeys(num)



// 11-masala
// Object ichidagi barcha qiymatlarni arrayga oâ€˜tkazing.
// Foydalanish: Object.values()



// const info = {
//     name:"Sardor",
//     age: 17,
// }

// function getValues(obj){
//     console.log(Object.values(obj));
// }

// getValues(info)



// 12-masala
// String ichidagi barcha boâ€˜sh joylarni olib tashlang.
// Foydalanish: replaceAll(" ", "")



// function removeSpaces(str){
//     console.log(str.replaceAll(" ", ""));
// }

// removeSpaces("Sardor    Nurillayev  1")




// 13-masala
// Arrayning teskari koâ€˜rinishini qaytaring.
// Foydalanish: reverse()



// const numbers = [1,2,3,4,5]

// function reverseArrays(arr){
//     console.log(arr.reverse());
// }

// reverseArrays(numbers)



// 14-masala
// Object.entries orqali objectni key-value arrayga aylantiring.
// Foydalanish: Object.entries()



// const info = {
//     name:"Sardor",
//     age: 17,
//     surname:"Nurillayev,"
// }

// function ObjectToEtries(obj){
//     console.log(Object.entries(obj));
// }

// ObjectToEtries(info)



// 15-masala
// Object ichida "admin" degan key bormi?
// Foydalanish: hasOwnProperty()



// const info = {
//     admin:"Sardor",
//     cheff:"Alisher",
// }

// function hasAdmin(obj){
//     console.log(obj.hasOwnProperty("admin"));
// }

// hasAdmin(info)



// 16-masala
// Stringning oxirgi 3 ta harfini ajrating.
// Foydalanish: slice()



// function lastThree(str){
//     console.log(str.slice(3));
// }

// lastThree("Sardor")



// 17-masala
// Object.entries() + fromEntries() orqali object ichidagi "age" qiymatiga 1 qoâ€˜shing.



// const info = {
//     name: "Sardor",
//     age: 17,
// }

// function increaseAge(obj){
//     if(obj.hasOwnProperty("age")){
//         obj.age = obj.age + 1;
//     }
//     return Object.fromEntries(Object.entries(obj))
// }

// console.log(increaseAge(info));



// 18-masala
// Stringni ichidagi har bir boâ€˜shliqdan keyin vergul qoâ€˜shing.
// Masalan: "salom dunyo" => "salom, dunyo"



// function addComma(str){
//     console.log(str.replaceAll(" ", ","));
// }

// addComma("Salom dunyo")



// 19-masala
// Massivda oxirgi boâ€˜lib qayerda "banana" turganini toping.
// Foydalanish: lastIndexOf()



// const fruits = ["apple", "melon", "banana"]

// function lastBananaIndex(arr){
//     console.log(arr.lastIndexOf("banana"));
// }

// lastBananaIndex(fruits)



// 20-masala
// Massivda 2-dan 5-gacha boâ€˜lgan elementlarni kesib oling.
// Foydalanish: slice()



// const numbers = [1,2,3,4,5,6,7,8]

// function getMiddle(arr){
//     console.log(arr.slice(2,5));
// }

// getMiddle(numbers)



// 21-masala
// String ichida "javascript" soâ€˜zini "JS" bilan almashtiring.
// Foydalanish: replaceAll()



// function shortenJS(str){
//     console.log(str.replaceAll("javascript","JS"));
// }

// shortenJS("Men hardoim javascript ishlataman")