const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 8000;


app.use(express.json());

//Connection
mongoose.connect('mongodb://127.0.0.1:27017/app-1')
    .then(() => console.log("mongodb Connected"))
    .catch(err => console.log("Mongo Error", err));


//Schema
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },

    lastName: {
        type: String,
        required: false,
    },

    email: {
        type: String,
        required: true,
        unique: true,
    },

    jobTitle: {
        type: String,
    },

    gender: {
        type: String,
    },
},{timestamps: true});


// model
const User = mongoose.model('User', userSchema);

//CRUD
app.post("/api/users", async (req, res) => {
    const body = req.body;

    if (
        !body || !body.firstName || !body.email || !body.gender || !body.jobTitle
    ) {
        return res.status(400).json({ msg: "All required fields are required" });
    }

    try {
        const result = await User.create({
            firstName: body.firstName,
            lastName: body.lastName,
            email: body.email,
            gender: body.gender,
            jobTitle: body.jobTitle
        });

        console.log("result", result);

        return res.status(201).json({ msg: "Success", data: result });
    } catch (err) {
        return res.status(500).json({ msg: "Server Error", error: err.message });
    }
});


//get
app.get("/users", async (req, res) => {
    const allDbUsers = await User.find({});

    const html = `
    <ul>
    ${allDbUsers.map((user) => `<li>${user.firstName} - ${user.email}</li>`).join("")}
    </ul>
    `;

    res.send(html);
});

app.get("/api/users", async (req, res) => {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
});

//patch
app.patch("/api/users/:id", async (req, res) => {
    const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    return res.json({
        msg: "User Updated Successfully",
        data: updatedUser
    });
});

//delete
app.delete("/api/users/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);

    return res.json({
        msg: "User Deleted Successfully"
    });
});

app.listen(PORT, () => {
    console.log(`Server started at PORT: ${PORT}`);
});