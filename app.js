const express=require("express")
const cors=require("cors")
const app=express()
const sequelize=require("./connection/dbconnection")
const sigincontroller=require("./controllers/sigincontroller")
const logincontroller=require("./controllers/logincontroller")

app.use(cors())
app.use(express.json())
app.post("/signup",sigincontroller.signup)
app.post("/login",logincontroller.login)
sequelize.sync()
.then(()=>
{
    app.listen(5000,()=>
    {
        console.log("running on server 5000")
    })
})
