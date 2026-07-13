const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({

    projectId:String,

    title:String,

    description:String,

    assignedTo:String,

    status:{
        type:String,
        default:"To Do"
    },

    comments:[String]

});

module.exports = mongoose.model("Task",TaskSchema);