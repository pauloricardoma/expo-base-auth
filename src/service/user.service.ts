import database from "../config/database";
import { UserRepository } from "../repository/user.repository";
import { UserCreateDto, UserUpdateDto } from "../types/users";

export class UserService {
  static async createUser(user: UserCreateDto) {
    const db = await database.getDatabase();
    const userRepository = new UserRepository(db);
    const existingUser = await userRepository.getUserByEmail(user.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    return userRepository.createUser(user);
  }

  static async updateUser(id: number, user: UserUpdateDto) {
    const db = await database.getDatabase();
    const userRepository = new UserRepository(db);
    return userRepository.updateUser(id, user);
  }

  static async getUserByEmail(email: string) {
    console.log('email', email);
    const db = await database.getDatabase();
    console.log('db', db);
    const userRepository = new UserRepository(db);
    console.log('userRepository', userRepository);
    return userRepository.getUserByEmail(email);
  }
}