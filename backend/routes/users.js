const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { validateUser, User } = require("../models/user");

const router = express.Router();


router.post("/signup", async (req, res) => {

    const { password } = req.body;

    const result = validateUser(req.body);
    if(result.error) return res.status(400).send(result.error.details[0].message);

    try {
        const existingEmail = await User.findOne({email: req.body.email});
        if(existingEmail) return res.status(404).send("Email already exists.");


        const hashedPassword = await bcrypt.hash(password, 10);
        
        const user = new User({
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
            role: req.body.role,
            image: req.body.image,
        });
        await user.save();
        
        const token = jwt.sign(
            {_id: user._id, name: user.name, email: user.email, role: user.role, image: user.image},
            process.env.SECRET_KEY,
        );

        return res.status(200).send({token, user:{id:user._id, email:user.email, name:user.name, role:user.role, image:user.image}});
    } catch (error) {
        res.status(500).send(error);
    }
});

router.post("/login", async (req, res) => {

    const { password, email } = req.body;

    const result = validateUser(req.body);
    if(result.error) return res.status(400).send(result.error.details[0].message);

    try {
        const user = await User.findOne({
            email: email,
            role: {$in: ["user", "admin"]}
        });
        if(!user) return res.status(404).send("Invalid User.")


        const validPAss = await bcrypt.compare(password, user.password);
        if(!validPAss) return res.status(404).send("Invalid User.")

        const token = jwt.sign(
            {_id: user._id, name: user.name, email: user.email, role: user.role, image: user.image},
            process.env.SECRET_KEY,
        );

        return res.status(200).send({token, user:{id: user._id, email: user.email, name: user.name, role: user.role, image: user.image}});
    } catch (error) {
        res.status(500).send(error);
    }
});


router.post("/admin-login", async (req, res) => {

    const { password, email } = req.body;

    const result = validateUser(req.body);
    if(result.error) return res.status(400).send(result.error.details[0].message);

    try {
        const user = await User.findOne({email: email});
        if(!user) return res.status(404).send("Invalid User.")

        if(user.role !== "admin") return res.status(404).send("Admin access required.");

        const validPAss = await bcrypt.compare(password, user.password);
        if(!validPAss) return res.status(404).send("Invalid User.")

        const token = jwt.sign(
            {_id: user._id, name: user.name, email: user.email, role: user.role, image: user.image},
            process.env.SECRET_KEY,
        );

        return res.status(200).send({token, user:{id: user._id, email: user.email, name: user.name, role: user.role, image: user.image}});
    } catch (error) {
        res.status(500).send(error);
    }
});




module.exports = router;