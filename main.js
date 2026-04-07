

const regex = /^#[A-Za-z0-9]+$/;



console.log(regex.test("#js")); 
console.log(regex.test("#coding2024")); 
console.log(regex.test("#super-tag")); 
console.log(regex.test("justtag")); 
console.log(regex.test("#")); 