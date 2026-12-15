


// ....................................................................................................
// Test Code
// ....................................................................................................


// class Person {

//   constructor (name , age){
//     this.name = name ;
//     this.age = age ;}

//   say(){
//     console.log(this.name);
//     console.log(this.age);
//   }
// }

// const person1 = new Person('Kamran',27);
// const person2 = new Person("ahmad",42);

// person2.say();





// const person = {
//   name: 'Kamran',
//   age: 27,
// }

// const person2 = {
//   name: 'ahmad',
//   age: 42,
// };

// console.log(person2.age >= person.age ? 'ahmad is older than Kamran' : 'Kamran is older than ahmad');
// console.log(person.age >= person2.age && "no" || "yes");

// const persons = {

//   name:'Kamran',age:27,job:'developer',city:'Tehran',country:'Iran'
// }

// for (const key in persons){
//   console.log(key + ":" + persons[key]);
// };



// const aaa = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];

// for (const letter in aaa){
//   console.log(letter,":",aaa[letter]);
// };


let array = [1,2,3,4,5,6,7,8,9,10];
// let double = array.map(number => number * number);
// console.log(double);

// let evens = array.filter(num => num % 3 === 1);
// console.log(evens);

// array.forEach(num => console.log(num * 2));

// let found = array.find (n => n > 3);   
// console.log(found);  //4 Because First Number has Bigger of 3 , Number 4 ! and Breack (condition)

// let sum = array.reduce((acc , num)=> acc + num , 0);
// console.log(sum)  // acc(name reduce)  + (sum array) , default property;

// let fuck = ["Kamran","Habibi"]
// console.log(fuck.join(" ")) // ->> "Kamran Habibi"





// const user = {

//   name:'Kamran',age:27,job:'developer',city:'Tehran',country:'Iran'
// }

// console.log(Object.keys(user));
// console.log(Object.values(user));
// console.log(Object.entries(user));
// console.log(Object.getOwnPropertyDescriptors(user));


// function user_1 (name){
//     window.alert(`Hi ${name} , you're my heart ♡ !`)
// }

// function say (callback){
//     const userName = 'Kiana';
//     callback(userName);
// }

// say((name)=>{
//     console.log(`I miss you ${name})`);
// });

// setTimeout(()=>{
//     window.alert("Wellcome My Friend")
// },2000)



// Asynchrnous
const num1 = 50;
console.log(num1);
console.log("starting");
console.log("heavy");
console.log("ending");

// new Promise((resolte , reject)=>{
//     let ready = true;

//     setTimeout(()=>{
//         if (ready){
//             resolte("yesss");
//         } 
//         else {
//             reject("nooop");
//         }
//     },3000)
// })

// .then((message)=>{
//     console.log("succsess");
// })
// .catch((error)=>{
//     console.log("Fuck Youuuuu !")
// });



// const myPromise = (delay , target)=>{
//     return new Promise((result , reject)=>{
//         let food = true;
//         setTimeout(()=>{
//             if (food){
//                 result(`${target}after ${delay}second`);
//             }
//             else{reject (`${delay}Not Ready`)};
//         },2000)
//     })
// }

// myPromise(2,"deser Readyyyyyy!").then((message)=>{
//     console.log(message);
//     myPromise(2,"food ready").then((message)=>{
//         console.log(message);
//         myPromise(2,"drink ready").then((message)=>{
//             console.log(message);
//         })
//     })
// })
// .catch((error)=>{
//     console.log(error);
// });






// const process_food =async()=>{
//     try{
//         const dessert = await myPromise(2,"Ready Dessert");
//         console.log(dessert);
//         const food = await myPromise(2,"Ready Food");
//         console.log(food);
//         const drink = await myPromise(2,"Ready Drink");
//         console.log(drink);
//     } catch (error){
//         console.log(error);
//     }
//  }




const myPromise = (second, message) => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(message), second * 1000);
    });
};


const process_food =async()=>{
    try{
        const dessert = await myPromise(2,"Ready Dessert");
        console.log(dessert);
        const food = await myPromise(2,"Ready Food");
        console.log(food);
        const drink = await myPromise(2,"Ready Drink");
        console.log(drink);
    } catch (error){
        console.log(error);
    }
 }

process_food();




// function getUser(){
//     fetch('https://jsonplaceholder.typicode.com/posts/1')
//     .then(response => response.json())
//     .then((json)=>{
//         console.log(json);
//     })
    
//     .catch((error)=>{
//         console.log("fuck",error);
//     })
// }
// getUser()


function getUser(){
    axios
    .get('https://jsonplaceholder.typicode.com/posts')
    .get(function(response){
        console.log(response);
    })
    .catch(function(error){
        console.log("fuck",error);
    })
}

getUser();
