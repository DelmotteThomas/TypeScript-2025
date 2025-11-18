interface UserInterface {
    id: number;
    name: string;
    email?: string; // Optional property
    getAddress(): string;
}

const user:UserInterface = {
    id: 1,
    name: "John Doe",
    getAddress: function() {
        return "123 Main St, Anytown, USA";
    } 
};

console.log(user.getAddress());


class UserModel implements UserInterface {
    id: number
    name: string;
    email?: string;
    constructor(id: number, name: string, email?: string) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
    getAddress(): string {
        return "456 Elm St, Othertown, USA";
    }   
}

