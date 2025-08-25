"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var net = require("net");
function newConnection(socket) {
    console.log("New connection", socket.remoteAddress, socket.remotePort);
    socket.on("end", function () {
        console.log("EOF.");
    });
    socket.on("data", function (data) {
        console.log("Date: ", data);
        socket.write(data);
        if (data.includes("q")) {
            console.log("Closing.");
            socket.end();
        }
    });
}
var server = net.createServer();
server.on("error", function (err) {
    throw err;
});
server.on("connection", newConnection);
server.listen({ host: "127.0.0.1", port: 4040 });
