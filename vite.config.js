import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    define: {
      'process.env.AI_KEY': JSON.stringify(env.VITE_AI_KEY),
      'process.env.AI_URL': JSON.stringify(env.VITE_AI_URL),
      'process.env.AI_MODEL': JSON.stringify(env.VITE_AI_MODEL)
    },
  }
})