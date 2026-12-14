const express = require('express');
const fs = require('fs');
const os = require('os');

const app = express();
const port = process.env.PORT || 3000;
const logFile = process.env.LOG_FILE || 'visits.log';

app.get('/', (req, res) => {
  fs.appendFileSync(logFile, `${new Date().toISOString()}\n`);
  res.send(`Hi from ${os.hostname()} as uid ${process.getuid()}\n`);
});

app.listen(port, () => console.log(`listening on ${port}`));
