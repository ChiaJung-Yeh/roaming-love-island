import http from 'node:http';
import {readFile,stat,realpath} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url));
const port=Number(process.env.PORT||4173);
const types={'.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.mp3':'audio/mpeg','.woff2':'font/woff2'};
http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  let name=decodeURIComponent(url.pathname);if(name==='/preview/'||name==='/preview')name='/preview/index.html';
  if(name!=='/'&&name!=='/index.html'&&!name.startsWith('/Album/')&&!name.startsWith('/preview/')&&!name.startsWith('/assets/')) throw Error('not found');
  const target=path.resolve(root,name==='/'?'index.html':'.'+name);
  const real=await realpath(target);
  if(!real.startsWith(root+path.sep)||!types[path.extname(real).toLowerCase()]||!(await stat(real)).isFile()) throw Error('not found');
  const data=await readFile(real);
  res.writeHead(200,{'Content-Type':types[path.extname(real).toLowerCase()],'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'});
  res.end(req.method==='HEAD'?undefined:data);
 }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('找不到檔案');}
}).listen(port,'127.0.0.1',()=>console.log(`漫遊嶼你：http://127.0.0.1:${port}`));
