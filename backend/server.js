require("dotenv").config();
const app = require("./src/app");
const pool = require("./src/db/db");

pool.query("SELECT 1")
    .then(()=> console.log("MYSQL connected"))
    .catch((err) => console.log("MYSQL connection failed: ",err.message));

app.listen(3000,()=>{
    console.log("server is running...")
});

