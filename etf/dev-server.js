import { createServer } from 'vite'

async function startDevServer() {
  const server = await createServer({
    configFile: 'vite.config.js',
    server: {
      port: 5175,
      middlewareMode: true,
      hmr: true,
      proxy: {
        '/assets/remoteEntry.js': {
          target: 'http://localhost:5175',
          changeOrigin: true,
          rewrite: (path) => path.replace('/assets', '')
        }
      }
    }
  })
  
  server.middlewares.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With, content-type, Authorization')
    next()
  })
  
  await server.listen(5175)
  console.log('Dev server running at http://localhost:5175')
}

startDevServer().catch(console.error)