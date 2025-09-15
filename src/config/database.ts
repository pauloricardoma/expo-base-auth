import * as SQLite from 'expo-sqlite';

export type DatabaseType = SQLite.SQLiteDatabase;

class Database {
  private db: Promise<DatabaseType>;

  constructor() {
    this.db = SQLite.openDatabaseAsync('db-name');
    this.init()
  }

  private async init() {
    const refDB = await this.db;
    await refDB.execAsync('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT)');
  }

  public async getDatabase(): Promise<DatabaseType> {
    return await this.db;
  }
}

export default new Database();