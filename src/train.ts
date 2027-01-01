
/** TASK Q:

Shunday function yozing, u 2 ta parametrga ega bo'lib
birinchisi object, ikkinchisi string bo'lsin.
Agar qabul qilinayotgan ikkinchi string, objectning
biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda */

//yechim:
function hasProperty(obj: object, str: string): boolean {
    return str in obj;
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); 
// true

console.log(hasProperty({ name: "BMW", model: "M3" }, "color"));
// false





// traditional FD => SSR => EJS
// modern FD => SPA (json format orqali frontend ozi qurad)=> React

/** TASK P:

Parametr sifatida yagona object qabul qiladigan function yozing.
Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]] */

// yechim:
function objectToArray(obj: object): [string, any][] {
    return Object.entries(obj);
}

console.log(objectToArray({ name: "David", age: 20 }));



/** TASK O:

Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
Qolganlari nested bo'lib yoki type'lari number emas. */

// Yechim:

function calculateSumOfNumbers(arr: any[]): number {
    let sum: number = 0;

    arr.forEach(item => {
        if (typeof item === "number") {
            sum += item;
        }
    });

    return sum;
}

console.log(calculateSumOfNumbers([10, "10", {son: 10}, true, 35, 5])); //50






/* Project Standarts:
  - Logging standarts
  - Naming standarts:
      function, method, variable => CAMEL
      class => PASCAL
      folder => KEBAB
      css => SNAKE
  - Error handling 

*/





/* TASK N:

Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false; */

// Yechim:

function palindromeCheck(word: string):boolean {
    return word === word.split("").reverse().join("");
}

console.log(palindromeCheck("racecar"));
console.log(palindromeCheck("dad"));
console.log(palindromeCheck("hello"));





/* 
Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

*/
//Yechim:
function getSquareNumbers(numbers: number[]) {
    return numbers.map(number => ({
        number: number,
        square: number ** 2
    }));
}

console.log(getSquareNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9]));




/* TASK L: 

Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc"; 
*/
//Yechim:

function reverseSentence(str: string) {
    return str
        .split(" ")
        .map(word => word.split("").reverse().join(""))
        .join(" ");
}

console.log(reverseSentence("David is jobless"));