import * as http from "node:http";
import * as fs from "fs";

http
  .createServer((req: http.IncomingMessage, res: http.ServerResponse) => {
    
    if(!req.url) return

    const url = new URL(req.url, "http://localhost:3444")

    let file = url.pathname

   switch (file) {
    case "/":
        file = "/index"
        break;
   
    case "/about":
        break;
    
    case "/contact-me":
        break;

    default:
        file = "/404"
        break;
   }
    fs.readFile(`.${file}.html`, "utf-8", (e, d) => {
      if (e) {
        console.error(e)
        return
      }
      res.writeHead(200, { "content-type": "text/html" });
      res.write(d);
      res.end();
    });

    //   res.write(file);
    //   res.end();
  })
  .listen(3444);
