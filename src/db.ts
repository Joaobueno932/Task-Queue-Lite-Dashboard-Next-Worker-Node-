import Database from 'better-sqlite3'
const db = new Database('queue.db'); db.pragma('journal_mode = WAL')
db.exec(`CREATE TABLE IF NOT EXISTS job (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, payload TEXT, status TEXT DEFAULT 'queued', updated_at TEXT)`)
export default db
