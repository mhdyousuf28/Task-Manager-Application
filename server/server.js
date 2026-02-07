const express = require("express");
const cors = require("cors");
const mongoosh = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

mongoosh
  .connect("mongodb://127.0.0.1:27017/taskDetails")
  .then(console.log("mongodb connected"));

const TaskSchema = new mongoosh.Schema({
 title: {type: String},
 description: {type: String},
 priority: {type: String},
 createdAT: {type:String},
 is_delete:{type:Boolean,default: false},
});

const db = mongoosh.model("details", TaskSchema);

// creating Task

app.post("/taskDetails", async (req, res) => {
  const response = await db.create(req.body);
  console.log(res.body);
  res.status(201).send({ mes: "task created", response });
});

// getting Task

app.get("/taskDetails", async (req, res) => {
  const response = await db.find({is_delete:false});
  res.send(response);
});

// update Task Details

app.put("/taskDetailss/:id", async (req, res) => {
  const response = await db.findByIdAndUpdate(req.params.id, req.body);

  res.json({ message: "Updated", response });
});

// soft delete

app.delete("/taskDetails/:id", async (req, res) => {
  console.log(req.params.id);

  const response = await db.findByIdAndUpdate(req.params.id,{is_delete:true});

  res.json({ message: "deleted", response });
});


app.listen(2004, () => {
  console.log("server listining");
});