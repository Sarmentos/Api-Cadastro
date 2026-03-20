import { User } from "../models/user";
import { randomUUID } from "crypto";

const users: User[] = [];

export const userService = {
  create(data: Omit<User, "id">): User {
    const userExists = users.find(u => u.email === data.email);

    if (userExists) {
      throw new Error;
    }

    const newUser: User = {
      id: randomUUID(),
      ...data,
    };

    users.push(newUser);

    return newUser;
  },

  list(): User[] {
    return users;
  },

    del(id: string): void {
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
      throw new Error;
    }

    users.splice(userIndex, 1);
  }

};