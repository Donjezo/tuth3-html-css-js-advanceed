var emrat = ["Naroni", "Denati", "Mati", "Tuana", "Puhiza"];
console.log(emrat);

console.log([0]);
console.log([2]);

//kjo metod shton emrin ne fund 
emrat.push("2toni");
console.log(emrat);

//kjo metod largon emrin ne fund
emrat.pop();
console.log(emrat);

//kjo metod shton emrin perpara
emrat.unshift("Arti");
console.log(emrat);

//kjo metod largon emrin ne fillim
emrat.shift();
console.log(emrat);

//kjo metod tregon gjatsin e elementeve
console.log(emrat.length);


console.log(emrat.indexOf("Tuana"))


console.log(emrat.includes("Arti"))
console.log(emrat.includes("mati"))

var number = [22,16,12,54,18,12];

console.log(number);


console.log(number.reverse());

number.sort();
console.log(number);

var list1 = [25,35,45];

var list2 = [255,344,455,54,32];

var rezultati = list1.concat(list2);

console.log(rezultati);

console.log(Math.floor(Math.random()*5));