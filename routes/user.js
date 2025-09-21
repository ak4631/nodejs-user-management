const express = require("express");
const router = express.Router();
const {handleGetAllUsers,handleCreateUser,handleGetSingleUser,handleDeleteUser, handleUpdateUser} = require("../controller/user");

router.route("/").get(handleGetAllUsers).post(handleCreateUser)

router.route("/:id")
.get(handleGetSingleUser)
.delete(handleDeleteUser)
.patch(handleUpdateUser)



module.exports = router

