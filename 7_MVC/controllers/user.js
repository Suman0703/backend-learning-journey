const User = require('../model/user');

// GET - All Users
async function handleGetAllUsers(req, res) {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
}

// GET - User By ID
async function handleGetUsersById(req, res) {
    const user = await User.findById(req.params.id);
    return res.json(user);
}

// POST - Create User
async function handleCreateUser(req, res) {
    const body = req.body;

    if (!body || !body.firstName || !body.email || !body.gender || !body.jobTitle) {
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

        return res.status(201).json({
            msg: "Success",
            data: result
        });

    } catch (err) {
        return res.status(500).json({
            msg: "Server Error",
            error: err.message
        });
    }
}

// PATCH - Update User
async function handleUpdateUser(req, res) {
    const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    return res.json({
        msg: "User Updated Successfully",
        data: updatedUser
    });
}

// DELETE - Delete User
async function handleDeleteUser(req, res) {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    return res.json({
        msg: "User Deleted Successfully",
        data: deletedUser
    });
}

module.exports = {
    handleGetAllUsers,
    handleGetUsersById,
    handleCreateUser,
    handleUpdateUser,
    handleDeleteUser
};