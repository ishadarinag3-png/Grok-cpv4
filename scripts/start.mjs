import {cpSync} from 'node:fs'
cpSync('public','.next/standalone/public',{recursive:true})
cpSync('.next/static','.next/standalone/.next/static',{recursive:true})
process.env.HOSTNAME=process.env.CLPA_HOST || '127.0.0.1'
await import('../.next/standalone/server.js')
