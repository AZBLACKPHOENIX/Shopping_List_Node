import http,{IncomingMessage, ServerResponse} from "http"
import { RoutesManager } from "./Route/routes"
const PORT =8080

const request = (req:IncomingMessage, res:ServerResponse)=>{
   RoutesManager(req, res)
}

const server = http.createServer(request)
server.listen(PORT, ()=>{
    console.log("RUNNING")
})
