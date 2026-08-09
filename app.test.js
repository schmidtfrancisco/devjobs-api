import { test, describe, before, after } from 'node:test'
import assert from 'node:assert'
import app from './index.js'

let server
const PORT = 3456
const BASE_URL = `http://localhost:${PORT}`

before(async () => {
  return new Promise((resolve, reject) => {
    server = app.listen(PORT, () => resolve())
    server.on('error', reject)
  })
})

describe('GET /jobs', () => {
  test('debería devolver un 200 y un JSON con los trabajos', async () => {
    const res = await fetch(`${BASE_URL}/jobs`)

    assert.strictEqual(res.status, 200)
    assert.equal(res.headers.get('content-type')?.includes('application/json'), true)

    const json = await res.json()
    assert.ok(Array.isArray(json.data), 'La respuesta debe ser un array')
  })

  test('debería filtrar por trabajos de tecnología', async () => {
    const tech = 'react'
    const response = await fetch(`${BASE_URL}/jobs?technology=${tech}`)
    assert.strictEqual(response.status, 200)
    const json = await response.json()
    assert.ok(
      json.data.every(job => job.data.technology.includes(tech)),
      `Todos los trabajos deben incluir la tecnología ${tech}`
    )
  })
})

describe('POST /jobs', () => {
  test('debería devolver un 201 y el trabajo añadido', async () => {
    const work = {
      titulo: 'Master IT',
      empresa: 'Pepe Grillo',
      ubicacion: 'Barcelona',
      data: {
        technology: ['react', 'javascript'],
        modalidad: 'remoto',
        nivel: 'junior'
      }
    }

    const response = await fetch(`${BASE_URL}/jobs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(work)
    })
    assert.strictEqual(response.status, 201)
    const json = await response.json()
    console.log(json)
    assert.ok(json.id, 'El trabajo debe tener un ID')
    assert.deepStrictEqual(json, {...work, id:json.id})
  })
})

after(async () => {
  return new Promise((resolve, reject) => {
    server.close((err) => {
      if (err) return reject(err)
      resolve()
    })
  })
})