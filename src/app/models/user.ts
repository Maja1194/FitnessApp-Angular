export class User {
    id: number;
    name: string;
    surname: string;
    username: string;
    email: string;
    city: string;
    avatar: string;
    status: string;
  
    constructor(id: number, name: string, surname: string, username: string, email: string, city: string, avatar: string, status: string
    ) {
      this.id = id;
      this.name = name;
      this.surname = surname;
      this.username = username;
      this.email = email;
      this.city = city;
      this.avatar = avatar;
      this.status = status;
    }
  }
  