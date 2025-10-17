interface obiekt {
  name: string;
  email: string;
}
interface guestObiekt {
  email: string;
  name: string;
}
interface adminObiekt {
  name: string;
  email: string;
  permissions: string;
}
class User {
  protected name: string;
  protected email: string;
  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }
  getDetails(): obiekt {
    return { name: this.name, email: this.email };
  }
  printUserDetails(): void {
    console.log(this.getDetails());
  }
}

class Admin extends User {
  protected permissions: string;
  constructor(name: string, email: string, permissions: string) {
    super(name, email);
    this.permissions = permissions;
  }
  getDetails(): adminObiekt {
    return { name: this.name, email: this.email, permissions: this.permissions };
  }
}

class Guest extends User {
  constructor(name: string, email: string) {
    super(name, email);
  }
  getDetails(): obiekt {
    return { email: this.email, name: this.name };
  }
}
function printUserDetails(user: User): void {
  console.log(user.getDetails());
}

const user1 = new User("John Doe", "test@gmail.com");
const admin1 = new Admin("Admin User", "test@admin.com", "all");
const guest1 = new Guest("Guest User", "user@gmail.com");

printUserDetails(user1);
printUserDetails(admin1);
printUserDetails(guest1);
