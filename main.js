// დავალება 1
let input = prompt("sheiyvanet ricxvi");
input = Number(input);
let myArray = [];
for (let i = 0; i < input; i++) {
  myArray.push(Math.round(Math.random() * 100));
}
console.log(myArray);

// დავალება 2
academy = {
  name: "Digital Academy",
  courses: ["JavaScript", "HTML", "CSS", "Angular", "React", "Python", "C#"],
};
let html = "HTML";
let htmlcss = html.concat("CSS");
for (let i = 0; i < academy.courses.length - 1; i++) {
  if (academy.courses[i] === "HTML" && academy.courses[i + 1] === "CSS") {
    academy.courses.splice(i, 2, htmlcss); 
    break;
  }
}

console.log(academy.courses);

// დავალება 3
let randomNumber = Math.round(Math.random() * 100);
let i = 0;
let array = [];
while (i < randomNumber) {
  if (i % 2 == 0) {
    array.push(i);
  }
  i++;
}
console.log(array);

// დავალება 4
let array1 = [];

while (array1.length < 15) {
  let randomNumber1 = Math.round(Math.random() * 30);
  if (!array1.includes(randomNumber1)) array1.push(randomNumber1);
}
console.log(array1);

// დავალება 5
let arr = [12, 45, 26, 4, 7, 14, 19];
let min = arr[0];
let max = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] < min) {
    min = arr[i];
  }
}
console.log(min);
for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}
console.log(max);
