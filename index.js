let a1 = 5;

console.log("task_1:  "+ typeof(a1));

// done


const isLoggedIn = true;
const hasPremium = false;

if (hasPremium) {
    console.log("task_2:  "+ true);
} else if (isLoggedIn) {
    console.log("task_2:  "+ false);
} else {
    console.log("task_2: qandaydir hato yuz berdi!");
}

// done


const amoutString = "124.58";

console.log(Number(amoutString));

//done


const num = 45;
const text = "10";

let sum = num + text;

console.log(typeof(sum)+ ": "+ sum);

// done


const ageNum = 30;
let a = ageNum + '';

console.log(typeof(a)+": "+ a);

// done


const str1 = "false";
const str2 = "";

console.log(Boolean(str1)+", "+ Boolean(str2));

// done


const a2 = 0;
const b2 = false;
let nat = a2 == b2;
console.log(nat + " buning sababi 0 ham false bo'ladi");

//done


const x = "100";
const y = 100;

let nat1 = x === y;

console.log(nat1 + " buning sababi uchta tenglik (===) type ni ham taqqoslaydi");

// done


const strNum = "50";

console.log(typeof(+strNum))

// done


const c = undefined;

const d = null;

let v = c == d;
let f = c === d;

console.log("c == d: "+v+"  c === d: "+ f);

// done


const cartTotalStr = 125;
const isPromoEntered = false;

if (cartTotalStr > 100 && isPromoEntered) {
    console.log("Katta chegirma (sababi "+cartTotalStr+" > 100 va isPromoEntered = true)");
} else if (cartTotalStr > 50 && isPromoEntered == false) {
    console.log("Kichik chegirma (sababi "+cartTotalStr+" > 50 va isPromoEntered = false)");
} else {
    console.log("chegirma yo'q")
}

// done


const deadlineDays = 3;

if (deadlineDays == 0 || deadlineDays == undefined) {
    console.log("muddat tugagan yoki berilmagan")
} else {
    console.log("Muddatga vaqt bor")
}

// done


const userInput = "0";

if (userInput) {
    console.log("truthy");
} else {
    console.log("falsy");
}

// done


const input1 = 20;
const input2 = "10";

let what = +(input2);

if (isNaN(what)) {
    console.log("NaN sababi "+input2+" songa aylanmaydi.");
} else {
    console.log(input1 - input2);
}

// done


const tempInputStr = "20";

let what1 = +tempInputStr;

if (isNaN(what1)) {
    console.log("NaN sababi temperatura maydoni noto'g'ri kiritilgan");
} else {
    console.log(+what1 + " type: " + typeof(what1));
}

// done