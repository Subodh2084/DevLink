import startExpressServer from "./main";

async function start() {
  await startExpressServer();
}

(async () => {
  await start();
})();
