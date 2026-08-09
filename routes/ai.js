process.loadEnvFile();

import { Router } from 'express';
import { streamText} from 'ai'
import OpenAI from 'openai';
import { JobModel } from '../models/job.js';
import { ca } from 'zod/v4/locales';
import { CONFIG } from '../config.js';
import rateLimit from 'express-rate-limit';

const aiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  message: {error: 'Demasidas solicitudes, por favor intente más tarde'},
  legacyHeaders: false,
  standardHeaders: 'draft-8',
})
export const aiRouter = Router();
aiRouter.use(aiRateLimiter)

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

aiRouter.get('/summary/:id', async (req, res) => {
  const { id } = req.params;
  const job = await JobModel.getById(id);
  
  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  const systemPrompt = `You are a helpful assistant that summarizes job descriptions in Spanish. Avoid other questions or comments and focus on providing a concise summary. Always answer with Markdown format.`;
  const prompt = [
    `Summarize the following job description in 3-6 sentences`,
    `Include required skills, company, location and role.`,
    `Use a conversational tone and avoid technical jargon in Spanish.`,
    `Title: ${job.titulo}`,
    `Company: ${job.empresa}`,
    `Location: ${job.ubicacion}`,
    `Description: ${job.descripcion}`,
  ].join('\n');

  try {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.setHeader('Transfer-Encoding', 'chunked')

    const stream = await openai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: prompt,
        }
      ],
      model: CONFIG.MODEL_AI,
      stream: true,
    });

    for await (const part of stream) {
      const content = part.choices[0].delta.content
      if (content) {
        res.write(content)
      }
    }

    return res.end()

    return res.json({ summary });
  } catch (error) {
    if (!res.headersSent) {
      res.setHeader('Content-Type', 'application/json')
      return res.status(500).json({ error: 'Failed to generate summary' });
    }
    
    return res.end()
  }
})