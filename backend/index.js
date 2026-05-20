import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer();
const io = new Server(httpServer, { /* options */ });

io.on("connection", (socket) => {
   console.log("new connection created")
   socket.on("message",(msg)=>{
    console.log(msg)
    io.emit("abc",msg)
   })
});

httpServer.listen(3000);