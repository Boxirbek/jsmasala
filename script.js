// 1-topshiriq: Musbat bo'lsa +1, manfiy bo'lsa -2, 0 bo'lsa 10 ga o'zlashtirish
let son1 = 5;
if (son1 > 0) {
    son1++;
} else if (son1 < 0) {
    son1 -= 2;
} else {
    son1 = 10;
}
console.log("1-topshiriq natijasi:", son1);

// 2-topshiriq: A va B teng bo'lmasa yig'indi, teng bo'lsa 0 ni o'zlashtirish
let A = 10, B = 20;
if (A !== B) {
    let yigindi = A + B;
    A = yigindi;
    B = yigindi;
} else {
    A = 0;
    B = 0;
}
console.log("2-topshiriq natijasi: A =", A, "B =", B);

// 3-topshiriq: 1 dan n gacha 5 ga bo'linmaydigan sonlarni chiqarish
let n = 15;
console.log("3-topshiriq natijasi (5 ga bo'linmaydiganlar):");
for (let i = 1; i <= n; i++) {
    if (i % 5 !== 0) {
        console.log(i);
    }
}

// 4-topshiriq: Musbat bo'lsa +1, aks holda o'zgartirmaslik
let son4 = -4;
if (son4 > 0) {
    son4++;
}
console.log("4-topshiriq natijasi:", son4);

// 5-topshiriq: 3-chi o'zgaruvchisiz a=5 va b=4 qiymatlarini almashtirish
let a5 = 5, b5 = 4;
a5 = a5 + b5;
b5 = a5 - b5;
a5 = a5 - b5;
console.log("5-topshiriq natijasi: a =", a5, "b =", b5);

// 6-topshiriq: Massivda son bor yoki yo'qligini aniqlash
let massiv6 = [4, 1, 6, 8, 9, 12, 44, 36, 78];
let qidiruv = 12;
console.log("6-topshiriq natijasi:", massiv6.includes(qidiruv) ? "Bor" : "Yo'q");

// 7-topshiriq: Eng kichik son va uning indeksini topish
let massiv7 = [4, 1, 6, 8, 9, 12, 44, 36, 78];
let min = massiv7[0];
let index7 = 0;
for (let i = 1; i < massiv7.length; i++) {
    if (massiv7[i] < min) {
        min = massiv7[i];
        index7 = i;
    }
}
console.log("7-topshiriq natijasi: Eng kichik =", min, "Indeksi =", index7);

// 8-topshiriq: 1 soni necha marta uchrashini hisoblash
let massiv8 = [4, 1, 6, 8, 9, 12, 44, 1, 1, 136, 78];
let sana = 0;
for (let i = 0; i < massiv8.length; i++) {
    if (massiv8[i] === 1) {
        sana++;
    }
}
console.log("8-topshiriq natijasi: 1 soni", sana, "marta uchradi");

// 9-topshiriq: Juft yoki toq ekanligini aniqlovchi funksiya
function tekshirJuftToq(son) {
    return son % 2 === 0 ? "Juft" : "Toq";
}
console.log("9-topshiriq natijasi (7):", tekshirJuftToq(7));

// 10-topshiriq: Uchta sonning eng kattasini topish funksiyasi
function kattasiniTop(s1, s2, s3) {
    return Math.max(s1, s2, s3);
}
console.log("10-topshiriq natijasi:", kattasiniTop(10, 25, 18));