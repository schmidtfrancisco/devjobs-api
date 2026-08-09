import { JobModel } from "../models/job.js"


export class JobController {
  static async getAll(req, res) {
    const { text, type, level, limit, offset, technology } = req.query

    const { total, limitNum, offsetNum, results, jobs } = await JobModel.getAll(
      { text, type, level, limit, offset, technology }
    )

    return res.json({ total: total, limit: limitNum, offset: offsetNum, results: results, data: jobs })
  }

  static async getId(req, res) {
    const { id } = req.params

    const job = await JobModel.getById(id)

    if (!job) {
      return res.status(404).json({ error: 'Empleo no encontrado' })
    }

    return res.json(job)
  }

  static async create(req, res) {
    const { titulo, empresa, ubicacion, data } = req.body

    const newJob = await JobModel.create({ titulo, empresa, ubicacion, data })

    return res.status(201).json(newJob)
  }

  static async update(req, res) {
    const { id } = req.params
    const { titulo, empresa, ubicacion, data } = req.body
    const updatedJob = await JobModel.update({ id, titulo, empresa, ubicacion, data })

    if (!updatedJob) {
      return res.status(404).json({ error: 'Empleo no encontrado' })
    }

    return res.json(updatedJob)
  }

  static async partialUpdate(req, res) {
    const { id } = req.params
    const { titulo } = req.body

    const patchedJob = await JobModel.partialUpdate({ id, titulo })

    if (!patchedJob) {
      return res.status(404).json({ error: 'Empleo no encontrado' })
    }

    return res.json(patchedJob)
  }

  static async delete(req, res) {
    const { id } = req.params
    
    const eliminated = await JobModel.delete(id)

    if (!eliminated) {
      return res.status(404).json({ error: 'Empleo no encontrado' })
    }

    return res.json({ message: 'Empleo eliminado' })
  }
}