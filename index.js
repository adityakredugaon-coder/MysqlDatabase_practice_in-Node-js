const { log } = require("console");
const db_teachers=require("./Db_teachers");
const exp=require("express");
const app=exp();
app.use(exp.json());

app.get("/getData",(req,res)=>{
    db_teachers.query("SELECT * FROM teachers",(error,result)=>{
        res.json({
            Message:"featch data successfully........",
            data:result
        });
    })

});

// Add new data ////////////////////////

app.post("/addNewTeacher",(req,res)=>{
    const adddata="INSERT INTO teachers(name,salary) values(?,?);";
    db_teachers.query(adddata,[req.body.name,req.body.salary],(error,result)=>{
        if (error) {
            console.log("teacher data  not added");
        }else{
            res.status(201).json({
                Message:"teacher data added successfully............",
                name:req.body.name,
                salary:req.body.salary
            });
        }
    })
});

// delete data teachers data////////////////////////////

app.delete("/deletedata/:id",(req,res)=>{
    const deletedata="DELETE FROM teachers WHERE id=?";
    const {id}=req.params;
    db_teachers.query(deletedata,[id],(error,result)=>{
        if (error) {
            console.log("teachers data deleted successfully ............");
        }else{
            res.json({
                Message:"Teacher data delete successfully..........."
            })
        }
    })
});

// Teacher data update using put method .....................

app.put("/updateData/:id",(req,res)=>{
    const updatedata="UPDATE teachers set name=?, salary=? where id=?";
    const {id}=req.params;
    const {name,salary}=req.body;
    db_teachers.query(updatedata,[name,salary,id],(error,result)=>{
        if (error) {
            console.log("teachers data not updated........");
        }else{
            res.status(200).json({
                Message:"teacher data updated successfully......",
                data:{
                    id:id,
                    name:name,
                    salary:salary
                }
            })
        }
    })
})

app.listen(2000,(error)=>{
    if (error) {
        console.log("server is not running ~~~~~~");
        
    }else{
    console.log("Server running successfully............");
    }
})












