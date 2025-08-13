let myName: String = "Aleixandrys"
let myAge: number = 25;
let myNickname: number | string;

myNickname = "Alex";

// normal array 
let myHobby: string[];
myHobby = ["coding", "reading", "gaming"];

// tuple array
let myProfile: [string, number, boolean];
myProfile = ["Aleixandrys", 25, true];

//! Custom Data Type
type Friend = {
  name: string;
  age: number;
  nickname?: string; // optional property
  hobbies: string[];
}

let ourFriends: string;

console.log(myName);
console.log({ myAge });
console.log({ myNickname });
console.log({ myHobby });
console.log({ myProfile });

console.log("Hello, World!");