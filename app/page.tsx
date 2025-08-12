import db from '../src/db'
export default function Page(){
  const rows = db.prepare("SELECT id,name,status,updated_at FROM job ORDER BY id DESC LIMIT 50").all()
  return <main style={{padding:16}}>
    <h2>Task Queue Lite</h2>
    <p>Enfileire com: <code>npm run enqueue</code></p>
    <table><thead><tr><th>ID</th><th>Nome</th><th>Status</th><th>Atualizado</th></tr></thead>
      <tbody>{rows.map((r:any)=>(<tr key={r.id}><td>{r.id}</td><td>{r.name}</td><td>{r.status}</td><td>{r.updated_at}</td></tr>))}</tbody>
    </table>
  </main>
}
