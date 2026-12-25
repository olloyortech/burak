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