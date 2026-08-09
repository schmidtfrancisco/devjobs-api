import * as z from 'zod'

const jobSchema = z.object({
  titulo: z.string({
      error: 'El título es obligatorio'
    }).min(3, 'El título debe tener al menos 3 caracteres')
    .max(100, 'El título no puede superar los 100 caracteres'),
  empresa: z.string({
      error: 'La empresa es obligatoria'
    }).min(2, 'La empresa debe tener al menos 2 caracteres')
    .max(50, 'La empresa no puede superar los 50 caracteres'),
  ubicacion: z.string({
      error: 'La ubicación es obligatoria'
    }).min(2, 'La ubicación debe tener al menos 2 caracteres')
    .max(50, 'La ubicación no puede superar los 50 caracteres'),
  data: z.object({
    technology: z.array(z.string()).min(1, 'Debe haber al menos una tecnología'),
    modalidad: z.string(),
    nivel: z.enum(['junior', 'mid', 'senior'], {
      error: 'El nivel debe ser "junior", "mid" o "senior"'
    })
  }),
})

export function validateJob(input) {
  return jobSchema.safeParse(input)
}

export function validatePartialJob(input) {
  return jobSchema.partial().safeParse(input)
}