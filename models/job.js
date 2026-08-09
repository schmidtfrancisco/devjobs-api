import jobs from '../jobs.json' with { type: 'json' }
import { db } from '../db/database.js'
import { DEFAULTS } from '../config.js'

export class JobModel {
  static async getAll({ text, type, level, limit = DEFAULTS.LIMIT_PAGINATION, offset = DEFAULTS.LIMIT_OFFSET, technology }) {
    let query = `
      SELECT j.*, GROUP.CONCAT(jt.technology) AS technologies
      FROM jobs j
      JOIN job_technologies jt ON j.id = jt.job_id
    `
    
    const conditions = []
    const params = []

    // if (text) {
    //   const searchTerm = text.toLowerCase()
    //   filteredJobs = filteredJobs.filter(job =>
    //     job.titulo.toLowerCase().includes(searchTerm) || job.descripcion.toLowerCase().includes(searchTerm)
    //   )
    // }

    if (technology) {
      conditions.push(``)
      params.push(technology)
    }

    if (type) {
      conditions.push(``)
      params.push(type)
    }

    if (level) {
      conditions.push(``)
      params.push(level)
    }

    if (conditions.length > 0) {
      query += 'WHERE' + conditions.join(' AND ')
    }

    // const limitNumber = Number(limit)
    // const offsetNumber = Number(offset)

    // const paginatedJobs = filteredJobs.slice(offsetNumber, offsetNumber + limitNumber)

    query += 'GROUP BY j.id'

    const rows = db.prepare(query).all(...params)
    return rows.map(row => ({
      id: row.id,
      title: row.title,
      company: row.company,
      location: row.location,
      description: row.description,
      data: {
        technology: row.technologies.split(','),
        modality: row.modality,
        level: row.level
      }
    }))

    // return { 
    //   total: filteredJobs.length, 
    //   limitNumber: limitNumber,
    //   offsetNumber: offsetNumber,
    //   results: paginatedJobs.length,
    //   jobs: paginatedJobs
    // }
  }

  static async getById(id) {
    const job = jobs.find(job => job.id === id)
    
    return job
  }

  static async create({ titulo, empresa, ubicacion, data }) {
    const newJob = {
      id: crypto.randomUUID(),
      titulo,
      empresa,
      ubicacion,
      data
    }

    jobs.push(newJob)
    return newJob
  }

  static async update({ id, titulo, empresa, ubicacion, data }) {
     const jobIndex = jobs.findIndex(job => job.id === id)

    if (jobIndex === -1) {
      return null
    }

    const updatedJob = {
      ...jobs[jobIndex],
      titulo,
      empresa,
      ubicacion,
      data
    }

    jobs[jobIndex] = updatedJob
    return updatedJob
  }

  static async partialUpdate({ id, titulo }) {
    const jobIndex = jobs.findIndex(job => job.id === id)

    if (jobIndex === -1)
      return null

    const patchedJob = {
      ...jobs[jobIndex],
      titulo
    }

    jobs[jobIndex] = patchedJob
    return patchedJob
  }

  static async delete(id) {
    const jobIndex = jobs.findIndex(job => job.id === id)

    if (jobIndex === -1) {
      return false
    }

    jobs.splice(jobIndex, 1)
    return true
  }
}