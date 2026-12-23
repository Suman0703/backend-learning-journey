const express = require("express");
const router = express.Router();

const {
    handleGetAllUsers,
    handleGetUsersById,
    handleCreateUser,
    handleUpdateUser,
    handleDeleteUser
} = require('../controllers/user');

// POST - Create User
router.post("/", handleCreateUser);

// GET - All Users
router.get("/", handleGetAllUsers);

// GET - User By ID
router.get("/:id", handleGetUsersById);

// PATCH - Update User
router.patch("/:id", handleUpdateUser);

// DELETE - Delete User
router.delete("/:id", handleDeleteUser);

module.exports = router;