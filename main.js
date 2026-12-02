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

// 조건문
const score2 = 87;

let grade;

if (score2 >= 90) {
  grade = "A";
} else if (score2 >= 80) {
  grade = "B";
} else {
  grade = "C";
}
console.log(`${score2}점은 ${grade}등급`);
// console.log("score2점은 grade등급");

// switch
console.clear();
const day = "화";

switch (day) {
  // case "월":
  //   console.log("주말이 아닙니다.");
  //   break;
  // case "화":
  //   console.log("주말이 아닙니다.");
  //   break;
  case "토":
  case "일":
    console.log("주말");
    break;
  default:
    console.log("평일");
}

// 삼항 연산자 한라인에 if문으로 정리
console.clear();

const age2 = 18;
const label = age2 >= 20 ? "성인" : "미성년";

console.log(label);

// 논리 연산자
const isMember = true,
  hasCoupon = false;

// AND false
console.log(isMember && hasCoupon);

// OR TRUE
console.log(isMember || hasCoupon);

// NOT false
console.log(!isMember);

// 반복문

// for (초기시작; 종료조건; 증감){
//   반복 로직
// }

let a = 1;
// a++; //a = a + 1;
// ++a; // a = a + 1;
console.log(a++); // 1
console.log(a); // 2

let b = 1;
console.log(++b); // 2
console.log(--b); // 1

// a--; // a = a - 1;
// --a; // a= a- 1;

// for (let i = 0; i < 5; i++) {}

// i : 0, 1, 2, 3, 4
// 5회 반복
for (let i = 0; i <= 5; i++) {
  console.log(`${i + 1} 번째 반복`);
}

// while (조건) <= 조건이 true인 동안 계속 반복
let amount = 1000;
let months = 0;

while (amount < 10000) {
  amount = amount * 1.1;
  months++;
  if (++months === 12) break;
}

console.log(`${months}개월 뒤에 ${Math.round(amount)}원이 됩니다.`);

// 배열에서 값을 하나씩
const fruits = ["사과", "바나나", "귤"];
// of 쓰면 하나씩 꺼냄
for (const fruit of fruits) {
  console.log(fruit);
}

const scoer3 = [72, 95, 88, 64, 91];
let sum = 0;
let max = scoer3[0]; // 72
for (const s of scoer3) {
  // sum += : sum = sum = s;
  sum += s;
  if (s > max) max = s;
}

// 평균(), 최고()

for (const s of scoer3) {
}
// 평균 (), 최고 ()
console.log(`평균 ${sum / scoer3.length},최고 ${max}`);

// console.clear();

// break, continue
for (let i = 0; i < 10; i++) {
  // 짝수는 건너뛴다.
  if (i % 2 === 0) continue;
  if (i >= 7) break;

  console.log(i);
}

// 구구단 for 2번 반복 1단 ~ 9단
// 내 답안
// for (let i = 0; i < 10; i++) {
//   for (let e = 0; e < 10; i++){
//     if (i > 10 ,e > 10) continue;
//   }
//      console.log(구구단);
//      console.log(구구단${i} x ${e});
// }

for (let dan = 1; dan < 10; dan++) {
  let line = "";
  for (let n = 1; n < 10; n++) {
    line += `${dan}x${n}=${dan * n}`;
  }
  console.log(line);
}
