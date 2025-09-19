var a = 5 ;
let b ="hi";
const c = 2 ;
console.log(a, b, c);

let age = 25;
if(age>=18) {
    console.log("Audit");
} else{
    console.log("minor");
}

for(let i=0;i<5;i++){
    console.log(i);
}

while(age<30){
    console.log("stilll young");
    age++;
}

nums = [1,2,3,4,5];
nums.forEach(num => console.log(num));

console.log(nums.map(num => num * 2));
console.log(nums.filter(num => num % 2===0));
console.log(nums.reduce((acc, num) => acc + num,0));

try{
    throw new Error("an error occured");
}
catch(e){
    console.error(e.message);
}
finally{
    console.log("Execution completed");
}

function greet(name) {
    console.log('hello,${name}!');
}
greet("sai");

let person='hello {name}',welcome;
console.log('${person}, Welcome to the platform!');

//arrow function
const add=(x,y) =>x+y;
console.log(add(3,4));


//schedulers
setTimeout(function () {
    console.log(" this runs after 3 sec");
},3000);
setInterval(function () {
    console.log(" this runs after 2 sec");
},2000);


//CALLBACK FUNCTION
function doHomework(subject,callback){
    console.log('starting my ${subject} homework');
    callback();
}
doHomework('math', function () {
    console.log('finished my homework');
});






