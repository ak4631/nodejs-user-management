const {User} = require("../models/user")

async function handleCreateUser(request,response) {
    const {email,firstName,gender,jobTitle} = request.body;

    const respo = await User.create({
        email:email,
        firstName:firstName,
        gender:gender,
        jobTitle:jobTitle
    });
    return response.status(201).json({"msg":"User Created"});
}

async function handleGetAllUsers(request,response) {
    const allUser = await User.find({});
    return response.status(200).json(allUser);
}

async function handleGetSingleUser(request,response){
    let id = request.params.id;
    const userById = await User.findOne({_id:id});
    return response.status(200).json(userById);
}

async function handleDeleteUser(request,response) {
    let id = request.params.id;
    const result = await User.deleteOne({_id:id});
    if(result.deletedCount == 1){
        return response.status(200).json({"msg":"User Deleted"});
    }
    else{
        return response.status(400).json({"msg":"Something Went Wrong"});
    }
}

async function handleUpdateUser(request,response) {
    let id = request.params.id;
    const {email,firstName,gender,jobTitle} = request.body;
    const body = {
        email:email,
        firstName:firstName,
        gender:gender,
        jobTitle:jobTitle
    };
    const result = await User.updateOne({_id:id},{$set:body})
    if(result.modifiedCount > 0){
        return response.status(200).json({"msg":"User Updated"});
    }
    else{
        return response.status(400).json({"msg":"Something Went Wrong"});
    }
}

module.exports = {handleCreateUser,handleGetAllUsers,handleGetSingleUser,handleDeleteUser,handleUpdateUser}