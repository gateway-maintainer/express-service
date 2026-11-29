import { app } from "./app.js";

const port = Number(process.env.PORT) || 3000;

const server = app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

let active = 0;
server.on("request", (_req, res) => {
  active++;
  res.on("close", ()=> active--);
});

process.on("SIGTERM", ()=> {
  console.log("SIGTERM received, closing server");
  const closeWhenIdle = () => 
    active === 0 ? server.close(() => process.exit(0)) : setTimeout(closeWhenIdle, 50);
  closeWhenIdle();
  setTimeout(() => {
    server.closeAllConnections();
    process.exit(1);
 }, 4000).unref();
});
