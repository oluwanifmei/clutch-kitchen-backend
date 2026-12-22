import {createServer} from 'node:http'
import health from './api/health.js'
import products from './api/products.js'

const routes=new Map([['/api/health',health],['/api/products',products]])
export const server=createServer((req,res)=>{
  const route=routes.get(req.url.split('?')[0])
  if(!route){res.writeHead(404);return res.end()}
  return route(req,res)
})
if(process.argv[1]===import.meta.filename)
  server.listen(3001,'127.0.0.1',()=>console.log('API at http://127.0.0.1:3001'))
