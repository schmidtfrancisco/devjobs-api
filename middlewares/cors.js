import cors from 'cors'

const ACCEPTED_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:5173',
]

const vercelRegex = /^https:\/\/devjobs.*\.vercel\.app$/

export const corsMiddleware = ({ acceptedOrigins = ACCEPTED_ORIGINS } = {}) => {
  return cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true)
      if (acceptedOrigins.includes(origin) || vercelRegex.test(origin)) {
        return callback(null, true)
      }
      return callback(new Error('Origen no permitido'))
    }
  })
}
