const mongoose = require('mongoose');
const User = require('../models/user');

const register = async(req, res) => {
    //Validate message to insure that all parameters are present
    if (!req.body.name || !req.body.email || !req.body.password)
    {
        return res
            .status(400)
            .json({"message": "All fields required"});
    }

    const user = new User(
        {
            name: req.body.name,    //set user name
            email: req.body.email,  //set e-mail address
            password: ''            //start with empty password
        });
    user.setPassword(req.body.password) //set user password
    const q = await user.save();

    if(!q)
    {
        //database returned no data
        return res
            .status(400)
            .json(err);
    }
    else 
    {
        //return new user token
        const token = user.generateJWT();
        return res
            .status(200)
            .json(token);
    }
};

module.exports = {
    register
};