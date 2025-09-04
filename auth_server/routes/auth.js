const router = require('express').Router();
const bcrypt = require('bcrypt'); 
const jwt = require('jsonwebtoken');
const { User, loginSchema} = require('../model/user');

//post - /api/auth
router.post('/',async(req,res) => {
    //input validation
    const{error,value} = loginSchema.validate(req.body);
    if(error) return res.status(400).send(error.details[0].message);

    //find user email
    const user = await User.findOne({email: value.email.toLowerCase()});
    if(!user) return res.status(401).send("Invalid Email or Password.");

    //check user password
    const ok = await bcrypt.compare(value.password, user.passwordHash);
    if(!ok) return res.status(401).send("Invalid Email or Password.");

    // create jwt token
    const token = jwt.sign(
        {
            id: user._id,
            email: user.email,
            name: user.firstName,
        },
        process.env.JWT_SECRET || "dev_secret_change_me",
        {expiresIn:process.env.JWT_EXPIRES_IN || '1h'}
    )

    //return token + user info
    res.send({
        message:"Logged in Successfully.",
        token,
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
    });
});

module.exports = router;