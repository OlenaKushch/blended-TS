// робимо окремі інтерфейси для параметрів, які приймаються і даних як повертаються


interface NewUser{
    name: string;
    age: number;
}

// interface User extends NewUser {
// isAdmin: boolean;
// }
// ======= 

interface User {
    name: string;
    age: number;
    isAdmin: boolean;
}

function createUser({ name, age }: NewUser): User {
return {
name,
 age,
 isAdmin: false
 };
}

createUser({ name: "Alice", age: 30 });
