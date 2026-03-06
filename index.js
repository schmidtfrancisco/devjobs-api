import express from 'express'
import { jobsRouter } from './routes/jobs.js'
import { DEFAULTS } from './config.js'
import { corsMiddleware } from './middlewares/cors.js'

const PORT = process.env.PORT ?? DEFAULTS.PORT
const app = express()

app.use(corsMiddleware())
app.use(express.json())

app.use('/jobs', jobsRouter)

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Servidor leventado en http://localhost:${PORT}`)
  })
}

export default app