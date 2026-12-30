// config.js — unchanged from Lesson 4
export const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY || '';
export const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || '';
export const GROQ_MODELS = [

  // config.js

  'openai/gpt-oss-20b',

  'openai/gpt-oss-120b',

  'qwen/qwen3.8-27b',

  'groq/compound-mini',

  'llama-3.1-8b-instant',

  'llama-3.3-70b-versatile',

  'gemma2-9b-it',

];