
function greetUser(name, greeting = "Hello") { 
    return `${greeting}, ${name}!`;
}

console.log(greetUser("Alice"));