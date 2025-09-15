import { DatabaseType } from "../config/database";
import { User, UserCreateDto, UserUpdateDto } from "../types/users";

export class UserRepository {
  constructor(private db: DatabaseType) {}

  public async createUser(user: UserCreateDto) {
    const query = 'INSERT INTO users (name, email) VALUES (?, ?)';
    const result = await this.db.runAsync(query, [user.name, user.email]);
    if (result.changes === 0) {
      throw new Error('Failed to create user');
    }
    const createdUser = await this.getUserById(result.lastInsertRowId);
    return createdUser;
  }

  public async updateUser(id: number, user: UserUpdateDto) {
    const query = 'UPDATE users SET name = ? WHERE id = ?';
    const result = await this.db.runAsync(query, [user.name, id]);
    if (result.changes === 0) {
      throw new Error('Failed to update user');
    }
    return true;
  }

  public async getUserById(id: number) {
    const query = 'SELECT * FROM users WHERE id = ?';
    const user = await this.db.getFirstAsync<User>(query, [id]);
    return user;
  }

  public async getUserByEmail(email: string) {
    console.log('Repository email', email);
    const query = 'SELECT * FROM users WHERE email = ?';
    const user = await this.db.getFirstAsync<User>(query, [email]);
    console.log('Repository user', user);
    return user;
  }

  public async deleteUser(id: number) {
    const query = 'DELETE FROM users WHERE id = ?';
    const result = await this.db.runAsync(query, [id]);
    if (result.changes === 0) {
      throw new Error('Failed to delete user');
    }
    return true;
  }
}