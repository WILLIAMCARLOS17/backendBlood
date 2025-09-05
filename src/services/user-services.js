import userModel from "../models/user.model.js";

export const createUSer = async (data) => {
    return await userModel.create(data);

};

export const updateUSerRole= async (id,value) => {
    await userModel.findByIdAndUpdate (id,value);
    return await getUserById(id);
};

export const findOneUser =async (filter)=> {
    return await userModel.findOne(filter)
};

export const updateManyUsers= async (filter) =>{
    return await userModel.updateMany(filter,update);
};

export const findUSers = async (filter)=>{
    return await userModel.find(filter)
};

export const updateUserById= async (id,value)=>{
    await userModel.findByIdAndUpdate(id,value,{new:true})
     return await getUserById(id)
    };

    export const updateUser= async(filter,value)=>{
        return await userModel.findOneAndUpdate(filter,value,{new:true});
    };

    export const findAndUpdateUser= async (id,value)=>{
        return await userModel.findByIdAndDelete(filter);

    };

    export const deleteOneUser = async (filter)=>{
        return await userModel.findByIAndDelete(filter);
    };

    export const findAllUsers= async ()=>{
        return await userModel.find()
    };


    export const getUSersByFilter= async (filter) =>{
        return await userModel.find()
    };


   export const getUserById = async (id)=>{
    return await userModel.findById(id)
   };

   

