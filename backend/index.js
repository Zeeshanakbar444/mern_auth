import app from "./app.js"

let port = process.env.PORT;
app.listen(port , ()=>{
    console.log(`app is listen on port number ${port}`)
})