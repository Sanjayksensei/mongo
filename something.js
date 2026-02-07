let msg = "hello fisat";

console.log(msg.length);
console.log(msg.toLocaleUpperCase());
console.log(msg.includes("fisat"));

// character access part
console.log(msg[0]);
console.log(msg.charAt(0));

//concat
let a = "Master";
let b = "Key";
let msg2 = a + " " + b;
console.log(msg2);

let msg3 = msg2.concat(" ",msg);
console.log(msg3);

// first occurence finding
console.log(msg3.indexOf("o"));

//trim
msg.trim();
msg.trimEnd();
msg.trimStart();



