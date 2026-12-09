// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling", // 0-20
//   "togri boshliq tanlang va koproq hato qiling", // 20-30
//   "uzingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling, foydasi yoq endi", // 60
// ];

const { count } = require("mongodb/lib/operations/cursor_ops");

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

function checkContent(soz1, soz2) {
  if (typeof soz1 !== "string" || typeof soz2 !== "string") {
    return "Faqat string qabul qilinadi";
  }

  if (soz1.length !== soz2.length) {
    return "False: uzunligi bir-xil emas";
  }

  for (let index = 0; index < soz1.length; index++) {
    if (!soz2.includes(soz1[index])) {
      return false;
    }
  }

  return true;
}

console.log(checkContent("hello", "olleh")); // true
console.log(checkContent("hello", "world")); // false
console.log(checkContent(1, 1)); // Faqat string qabul qilinadi
