import Database from "better-sqlite3";

const db = new Database('jobs.db')

db.exec(`
  CREATE TABLE jobs (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    company TEXT NOT NULL,
    modality TEXT NOT NULL
  )  
`)

const insert = db.prepare(
  'INSERT INTO jobs (id, title, company, modality) values (?, ?, ?, ?)'
)

insert.run('1', 'Frontend Developer', 'TechCorp', 'remote')
insert.run('2', 'Backend  Developer', 'Startup X', 'hybrid')

const allJobs = db.prepare('SELECT * FROM jobs').all()
console.log('Todos los jobs:', allJobs)

db.close()