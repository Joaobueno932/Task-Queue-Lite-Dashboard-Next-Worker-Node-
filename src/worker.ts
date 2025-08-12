import db from './db.js'
function processJob(name:string, payload:any){
  console.log('Processing', name, payload)
  // simulate work
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500)
}
console.log('Worker started')
setInterval(()=>{
  const row = db.prepare("SELECT * FROM job WHERE status='queued' ORDER BY id LIMIT 1").get()
  if(row){
    db.prepare("UPDATE job SET status='running', updated_at = datetime('now') WHERE id=?").run(row.id)
    try{
      processJob(row.name, JSON.parse(row.payload||'{}'))
      db.prepare("UPDATE job SET status='done', updated_at = datetime('now') WHERE id=?").run(row.id)
    }catch(e){
      db.prepare("UPDATE job SET status='failed', updated_at = datetime('now') WHERE id=?").run(row.id)
    }
  }
}, 1000)
