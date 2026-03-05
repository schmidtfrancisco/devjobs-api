import jobs from '../jobs.json' with { type: 'json' }
import { DEFAULTS } from '../config.js'

export class JobModel {
  static async getAll({ text, type, level, limit = DEFAULTS.LIMIT_PAGINATION, offset = DEFAULTS.LIMIT_OFFSET, technology }) {
    let filteredJobs = jobs

    if (text) {
      const searchTerm = text.toLowerCase()
      filteredJobs = filteredJobs.filter(job =>
        job.titulo.toLowerCase().includes(searchTerm) || job.descripcion.toLowerCase.includes(searchTerm)
      )
    }

    if (technology) {
      filteredJobs = filteredJobs.filter(job =>
        job.data.technology.includes(technology.toLowerCase())
      )
    }

    if (type) {
      filteredJobs = filteredJobs.filter(job =>
        job.data.modalidad === type.toLowerCase()
      )
    }

    if (level) {
      filteredJobs = filteredJobs.filter(job =>
        job.data.nivel === level.toLowerCase()
      )
    }

    const limitNumber = Number(limit)
    const offsetNumber = Number(offset)

    const paginatedJobs = filteredJobs.slice(offsetNumber, offsetNumber + limitNumber)

    return { 
      total: jobs.length, 
      limitNumber: limitNumber,
      offsetNumber: offsetNumber,
      results: paginatedJobs.length,
      jobs: paginatedJobs
    }
  }

  static async getById(id) {
    const job = jobs.find(job => job.id === Number(id))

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