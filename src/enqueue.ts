import db from './db.js'
const name = process.argv[2] || 'sample'
const payload = JSON.stringify({ time: Date.now() })
db.prepare("INSERT INTO job(name, payload, status, updated_at) VALUES (?,?, 'queued', datetime('now'))").run(name, payload)
console.log('Enqueued:', name)
