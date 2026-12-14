import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.dirname(fileURLToPath(import.meta.url));
const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json"};
const server=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
 let file=path.resolve(root,"."+pathname);
 if(!file.startsWith(root)){res.writeHead(403);return res.end("Forbidden")}
 if(pathname==="/")file=path.join(root,"index.html");
 fs.readFile(file,(err,data)=>{
  if(err){res.writeHead(404);return res.end("Not found")}
  res.writeHead(200,{"Content-Type":types[path.extname(file)]||"application/octet-stream","Cache-Control":"no-store"});
  res.end(data);
 });
});
server.listen(4173,"127.0.0.1",()=>console.log("Doom Hands: http://localhost:4173"));
