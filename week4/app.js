const express = require('express')
const PORT = 3000;
const logger = require('./middleware/logger')
const app = express()

app.use(logger)
app.get('/', (req,res)=>{
    res.send("check your terminal")
})
app.listen(PORT,()=>{
    console.log(`server has started on http://localhost:${PORT}`)
})