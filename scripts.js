function percentsOff(price, discount) {
	const sconto = (price * discount) / 100;
	const totalDiscount = price - sconto;
	return totalDiscount;
}
const age = prompt("Inserisci l'eta");
if(isNaN(age)) {
    parseInt(prompt("Non è un numero, per favore scrivere un nuomero"));
}
const distance = prompt("Inserisci la distanza")
if(isNaN(distance)) {
    parseInt(prompt("Non è un numero, per favore scrivere un nuomero"));
}
const price = 0.21 * distance;
let discount = 20;
if (age >= 18 && age < 65) {
  discount = 0;
} else if(age > 65) {
  discount = 40;
 };
const totalDiscount = percentsOff(price, discount);
console.log(`Il prezzo scontato è di $${totalDiscount}`);

