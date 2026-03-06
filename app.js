// 10 A - true
// let ism = prompt("text kiriting: ");
// let isTrue = false;

// if (ism.length >= 10) {
//   for (let i = 0; i < ism.length; i++) {
//     if (ism[i] == "A") {
//       isTrue = true;
//       break;
//     }
//   }
// } else {
//   console.log("10 dan katta emas");
// }
// console.log(isTrue);
// ==============================================
// let mail = prompt("Email kiriting: ");

// if (mail.includes("@")) {
//   console.log(true);
// } else {
//   console.log(flase);
// }
// ==============================================

// let ism = prompt("ism kiriting");
// let name = "";
// name += ism[0].toUpperCase();

// for (let i = 1; i < ism.length; i++) {
//   name += ism[i];
// }

// console.log(name);
// =========================================

// let ism = prompt("ism kiriting");
// let soni = 0;
// let unlilar = "aiueo";

// for (let i = 0; i < ism.length; i++) {
//   for (let j = 0; j < unlilar.length; j++) {
//     if (ism[i].includes(unlilar[j])) {
//       soni++;
//     }
//   }
// }

// console.log(soni);

// UYGA VAZIFA
// 1-masala  foydalanuvchi matn kiritiadi uni uzunigini toping va konsolega chiqaring
// let matn = "MarufovaShahrizodabonu";

// console.log(matn.length);
// ====================================================================

// 2-masala foydalanuvchi ismini kiritadi uni uni katta harflarda qaytaring

// let ism = prompt("Ism kiriting: ");
// let name = "";
// name += ism[0].toUpperCase();

// for (let i = 1; i < ism.length; i++) {
//   name += ism[i];
// }
// console.log(name);
// =====================================================================

// 3-masala foydalanuvchi ismini kiritadi uni uni katta kichik harflarda qaytaring qaytaring
// let ism = prompt("Ism kiriting");

// console.log(ism.toUpperCase());
// console.log(ism.toLowerCase());
// ====================================================================

// 4-masala foydalanuvchi ismini kiritadi uni biirnchi harfini katta qolganlaini kichik harfda qaytring

// let ism = prompt("Ism kiriting: ");
// let name = "";
// name += ism[0].toUpperCase();

// for (let i = 1; i < ism.length; i++) {
//   name += ism[i].toLocaleLowerCase();
// }
// console.log(name);
// ===================================================================

//5-  foydalanuvchi matn va harf kiritadi harf shu matn ichida bormi yoqi boolean type qaytarsin

// let matn = prompt("Matn kiriting: ");
// let harf = prompt("Harf kiriting: ");

// if (matn.includes(harf)) {
//   console.log(true);
// } else {
//   console.log(false);
// }
// =================================================================

//6-masala foydalanuvchi matn kiritadi unda nechta unli harf borligini qaytaring

// let matn = prompt("Matn kiriting: ");
// let soni = 0;
// let unlilar = "aiueo";

// for (let i = 0; i < matn.length; i++) {
//   for (let j = 0; j < unlilar.length; j++) {
//     if (matn[i].includes(unlilar[j])) {
//       soni++;
//     }
//   }
// }
// console.log(soni);
// ================================================================

//7-mASALA foydalanuvchi matn kiritadi unda nechta element qatnashganini aniqlang bunda probellar yani bosh joylar inobatga olinmasin
// let matn = prompt("Matn kiriting: ");
// let soni = 0;

// for (let i = 0; i < matn.length; i++) {
//   if (matn[i] !== " ") {
//     soni++;
//   }
// }
// console.log(soni);
// ============================================================

//8-masala matn kiritadi va harf kiritadi shu harfni indexsini toping
// let matn = prompt("Matn kiriting: ");
// let harf = prompt("Harfi kiriting: ");

// console.log(matn.indexOf(harf));
// ============================================================

//9-masala matn kiritadi va harf kiritadi shu harfni indexsini toping bunda indexOf() methodidan foydalanmang

// let matn = prompt("Matn kiriting: ");
// let harf = prompt("Harfi kiriting: ");

// for (let i = 0; i < matn.length; i++) {
//   if (matn[i] === harf) {
//     console.log(i);
//   }
// }
// ===========================================================

// 10-masala foydalanuvchi raqam va matn aralash string kiritadi bundan raqamlarni ajratib olib qaytaring
// let text = prompt("Text kiriting: ");
// let raqamlar = "0123456789";
// let newRaqam = "";

// for (let i = 0; i < text.length; i++) {
//   if (raqamlar.includes(text[i])) {
//     newRaqam += text[i];
//   }
// }

// console.log(newRaqam);
// =======================================================
