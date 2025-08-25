import * as net from "net";

function newConnection(socket: net.Socket): void {
  console.log("New connection", socket.remoteAddress, socket.remotePort);

  socket.on("end", () => {
    console.log("EOF.");
  });

  socket.on("data", (data: Buffer) => {
    console.log("Data: ", data);
    socket.write(data);

    if (data.includes("q")) {
      console.log("Closing.");
      socket.end();
    }
  });
}

let server = net.createServer();
server.on("error", (err: Error) => {
  throw err;
});
server.on("connection", newConnection);
server.listen({ host: "127.0.0.1", port: 4040 });
