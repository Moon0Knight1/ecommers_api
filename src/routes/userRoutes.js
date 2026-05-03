const express = require("express");
const router = express.Router();
const AppDataSource = require("../db");

router.post("/users", async (req, res) => {

    try {
        const { name, email, password } = req.body;

        const userRepo = AppDataSource.getRepository("User");

        const existing = await userRepo.findOne({
            where: { email }
        });

        if (existing) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const user = userRepo.create({
            name,
            email,
            password
        });

        await userRepo.save(user);

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;