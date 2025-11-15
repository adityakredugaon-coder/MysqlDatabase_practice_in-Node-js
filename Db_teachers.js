const db_teacher=require("mysql");
const dbconnection=db_teacher.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"edugaon"
});

dbconnection.connect((Error)=>{
    if (Error) {
        console.log("database is not connected ");
    }else{
        console.log("database is connected successfully...........");
    }
})

module.exports=dbconnection;