console.log("1, start");

setTimeout(()=>{
    console.log("2, inside setTimeout");
},0);

Promise.resolve().then(()=>{
    console.log("3, inside Promise");
});

console.log("4, end");


function getdata(a,callback) {
    console.log("fetching data");
    setTimeout(()=>{
        console.log("data is fetched");
        callback(a);
    },1000);
}

console.log("start");

getdata(2,(u)=>{
    console.log("user is",u);
});

console.log("end");

//callback hell

const arr=[1,2,3,4,5];
const a2=arr.filter(i=>i%2==0);
const a1=arr.map(i=>i*2);
const a3=arr.reduce((acc,i)=>acc+i,20);
console.log(a1);

console.log(a2);
console.log(a3); 

const a=['alice','bob','charlie'];
const au=a.map(i=>i.toUpperCase());
console.log(au);

const users = [
  { name: "John", age: 25 },
  { name: "Jane", age: 17 },
  { name: "Alex", age: 32 },
  { name: "Mia", age: 15 }];

  const adults=users.filter(i=>i.age>=18).map(i=>i.name);
    console.log(adults);

    const cart = [
  { name: "Laptop", price: 1200 },
  { name: "Mouse", price: 25 },
  { name: "Keyboard", price: 80 }]

  const t=cart.reduce((acc,i)=>acc+i.price,0);
    console.log(t);

    const people = [
  { first: "John", last: "Doe" },
  { first: "Anna", last: "Smith" }];

  const fn=people.map(i=>i.first+" "+i.last);
    console.log(fn);

    const products = [
  { name: "iPhone 14", price: 1200, inStock: true },
  { name: "MacBook", price: 1800, inStock: false },
  { name: "AirPods", price: 250, inStock: true },
  { name: "iPad Pro", price: 1100, inStock: true }];

  const pp=products.filter(i=>i.price>1000 && i.inStock).map(i=>i.name);
  console.log(pp);

  const students = [
  { name: "Riya", score: 92 },
  { name: "Aman", score: 78 },
  { name: "Sneha", score: 88 },
  { name: "Karan", score: 65 },
  { name: "Priya", score: 95 }];