let pets = ["dog", "cat", "hamster", "cat"];

console.log(pets);
console.log(pets.length);
console.log(pets[1]);

// = gefa/skrifa value
// == Hálfur samanburður
// === Absolute samanburður


console.log(pets.includes("cat"));
console.log(pets.indexOf("cat"));

let nums = [1,2,3,4,5,6];

console.log(nums);
// Slice slær út value í lista frá index1 að index2; er eins og copy
let index1 = 2;
let index2 = 5;
let sliced = nums.slice(index1, index2);
console.log(sliced);

// Notum splice til að taka úr og getum svo skilið eftir einhver variables í staðinn fyrir það sem við tókum.
// Splice array.splice(start, deleteCount), er eins og cut
let spliced = nums.splice(1,3,100,99);
console.log(nums);
console.log(spliced);

let letters = ["c", "a", "g", "z"];
console.log(letters);

letters.sort();
letters.reverse();

console.log(letters);

// map, filter, reduce - Þetta helsta
// map mappar yfir hvert item í array og runnar einhverja skipun fyrir hvern item.
// filter mappar yfir hvert item í array og ef hann uppfyllir setter kröfur þá skilar hann honum til baka.
// reduce byrjar með einhvern grunn og bætir við hverjum item ofan á hann.

let numbers = [1,2,3,4,5];
console.log(numbers);

let doubled = numbers.map((n) => n * 2);
console.log(doubled);

let even = numbers.filter((n) => n % 2 === 0 );
console.log(even);

let sum = numbers.reduce((sum, n) => sum + n);
console.log(sum);





