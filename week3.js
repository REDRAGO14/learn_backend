const express = require("express")
const port = 3000
const logger = require('./middleware/logger')

const app = express()

app.use(logger);

app.get('/', (req, res) => {
    res.send("check your terminal!");
});

app.listen(port, () => {
    console.log(`server is running at http://localhost:${port}`)
})