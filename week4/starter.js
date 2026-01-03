//setup
const express = require('express')
const app = express()
const PORT = 3000

//basic route
app.get('/home', (req,res) =>{
    res.send("hello this is  message FOR REDRAGON")
})

//json routing

app.get('/api/user', (req,res) => {
    res.json(
        {
            id: 5,
            username: "REDRAGON"
        }
    )
})

//init server with listen
app.listen(PORT, () =>{
    console.log(`server has started at http://localhost:${PORT}`)
})