// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling", // 0-20
//   "togri boshliq tanlang va koproq hato qiling", // 20-30
//   "uzingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling, foydasi yoq endi", // 60
// ];

const { Router } = require("express");

// const { count } = require("mongodb/lib/operations/cursor_ops");

// const { count } = require("mongodb/lib/operations/cursor_ops")

// // CALLBACK function
// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setInterval(function () {
//       callback(null, list[5]);
//     }, 1000);
//   }
// }

// console.log("passed here 0");
// maslahatBering(70, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log(data);
//   }
// });

// console.log("passed here 1");

// // ASYNC function
// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         resolve(list[5]);
//       }, 5000);
//     });
//   }
// }

// // then/catch
// console.log("passed here 0");
// maslahatBering(65)
//   .then((data) => {
//     console.log("javob:", data);
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });
// console.log("passed here 1");

// // asyn/await
// async function run() {
//   let javob = await maslahatBering(25);
//   console.log(javob);
//   javob = await maslahatBering(70);
//   console.log(javob);
//   javob = await maslahatBering(41);
//   console.log(javob);
// }
// run();

// A-TASK:

// Shunday 2 parametrli function tuzing,

// hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.

// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// @MITASK

// function ABC(harf, soz) {
//   let q = 0;
//   console.log("MIT TASK");
//   for (let i = 0; i < soz.length; i++) {
//     if (soz[i] === harf) {
//       q++;
//     }
//   }

//   return q;
// }

// console.log(ABC("a", "saaasa"));

// B-TASK:

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// @MITASK

// console.log(countDigits("Saloe3d0"));

// function countDigits(string) {
//   let count = 0;

//   for (let i = 0; i < string.length; i++) {
//     if (string[i] >= "0" && string[i] <= "9") {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countDigits("Saloe3d0")); // 2
// console.log(countDigits("ad2a54y79wet0sfgb9")); // 7
// console.log(countDigits("hello")); // 0

// C-TASK:

// Shunday function tuzing, u 2ta string parametr ega bolsin, hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin
// MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;

// @MITASK

// function checkContent(soz1, soz2) {
//   if (typeof soz1 !== "string" || typeof soz2 !== "string") {
//     return "Faqat string qabul qilinadi";
//   }

//   if (soz1.length !== soz2.length) {
//     return "False: uzunligi bir-xil emas";
//   }

//   for (let index = 0; index < soz1.length; index++) {
//     if (!soz2.includes(soz1[index])) {
//       return false;
//     }
//   }

//   return true;
// }

// console.log(checkContent("hello", "olleh")); // true
// console.log(checkContent("hello", "world")); // false
// console.log(checkContent(1, 1)); // Faqat string qabul qilinadi

// Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin,
// hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul.

// Har bir method ishga tushgan vaqt ham log qilinsin.
//  MASALAN: const shop = new Shop(4, 5, 2);
// shop.qoldiq()
//  return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud!

// shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq()

// return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

// const moment = require("moment");

// class Shop {
//   constructor(non, lagmon, cola) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   qoldiq() {
//     console.log(
//       `Hozir ${moment().format(`HH:mm`)} da ${this.non} ta non, ${this.lagmon} ta lagmon va ${this.cola} ta cola qoldi:,`,
//     );
//   }

//   sotish(mahsulot, soni) {
//     if (mahsulot in this) {
//       if (this[mahsulot] >= soni) {
//         this[mahsulot] -= soni;

//         console.log(
//           `${moment().format(`HH:mm`)} da ${soni} ta ${mahsulot} sotildi`,
//         );
//       } else {
//         console.log(`${moment().format(`HH:mm`)} da mahsulot yetarli emas`);
//       }
//     } else {
//       console.log(
//         ` ${moment().format(`HH:mm`)} da bunday mahsulot mavjud emas`,
//       );
//     }
//   }

//   qabul(mahsulot, soni) {
//     if (mahsulot in this) {
//       this[mahsulot] += soni;
//       console.log(
//         `${moment().format(`HH:mm`)} da ${soni} ta ${mahsulot} qabul qilindi`,
//       );
//     } else {
//       console.log(`${moment().format(`HH:mm`)} da bunday mahsulot mavjud emas`);
//     }
//   }
// }

// const shop = new Shop(4, 5, 2);
// shop.qoldiq();
// shop.sotish("cola", 3);
// shop.qoldiq();
// shop.qabul("lagmon", 5);
// shop.qoldiq();

// Shunday function tuzing,
//  u bitta string argumentni qabul qilib osha stringni teskari qilib return qilsin.
// MASALAN: getReverse("hello") return qilsin "olleh".

// function getReverse(string) {
//   const array = string.split("");
//   const reverse = array.reverse();
//   const join = reverse.join("");
//   return join;
// }

// const result = getReverse("salom");

// console.log(result);

// function getReverse(word) {
//   for (let i = 0; i < word.length; i++) {
//     for (let j = i + 1; j < word.length; j++) {
//       if (word[i] === word[j]) {
//         return true;
//       }
//     }
//   }

//   return false;
// }

// console.log(getReverse("hello")); // true

// function countVowels(string) {
//   let count = 0;

//   for (let i = 0; i < string.length; i++) {
//     if ("aeiou".includes(string[i])) {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countVowels("salom"));

// L-TASK
//  u string qabul qilsin

//  va string ichidagi hamma sozlarni chappasiga yozib

// sozlar ketma-ketligini buzmasdan stringni qaytarsin.

// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc".

// @MITASK

// function reverseSentence(soz) {
//   const split = soz.split(" "); // gapni sozlarga bo'lib olish
//   const mapping = split.map((harf) => harf.split("").reverse().join("")); // so'zlarni ichiga kirib, split qilib harflarga bolyapmiz va teskari qilib qo'shib qoyyapmiz
//   const result = mapping.join(" "); // tayyor sozlarni gap qilib qoshib qoyyapmiz

//   return result;
// }

// console.log(reverseSentence("salom qalaysiz"));

function getSquaereNumbers(numbers) {
  const mapping = numbers.map((n) => {
    return {
      number: n,
      square: n * n,
    };
  });
  return mapping;
}

console.log(getSquaereNumbers([1, 2, 3]));
