// console.log("Hello, World");
// console.log(1 + 20);
// console.log([1, 2, 3]);
// console.table([
//   { 과목: "HTML", 점수: 90 },
//   { 과목: "Python", 점수: 90 },
//   { 과목: "DB", 점수: 90 },
// ]);
//

// var age = 30; // 현재는 사용하지 않는 문법
//상수
const name = "김칸트";
//변수
let score = 80;
score = score + 15;

// console.log(score);

// 자료형
let age = 30;
console.log(typeof 20);
console.log(typeof "hello");
console.log(typeof true);
console.log(typeof undefined);
//null은 원시값, 초기 버그
console.log(typeof age);

//bigint
console.log(typeof 10n);

// object
console.log(typeof [1, 2, 3]);
console.log(typeof { a: 1 }); //

console.clear();
let course = "수영기초";
const week = 3;
console.log("강좌: " + course);
console.log(`강좌: ${course}, ${week}주`);
course = "Tenies Basic";
console.log(
  course.length,
  course.toUpperCase(),
  course.toLocaleLowerCase(),
  course.includes("Basic"),
);
console.log("3" + 4); // 34
console.log("3" * 4); //  12
console.log("a3" * 4); // NaN

// 연산자
// "1" 숫자로 형을 변환한 후에 비교연산 : true
console.log(1 == "1");
// 자료형까지 비교 (이 연산자만 사용함)
console.log(1 === "1");

// false => 0
console.log(0 == false); //true

// 나머지 연산 (Moduler) %
console.log(10 % 3); // 1

// 거듭제곱
console.log(2 ** 10); // 2^10 = 1024

// zero div
console.log(10 / 0); // Infinity
