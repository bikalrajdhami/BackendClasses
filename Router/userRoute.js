const express = require("express");
const router = express.Router();

const {
    registerUser,
    userLogin,
    getUser,
    userbyid,
    updateuser,
    deleteuser
} = require("../Controller/userController");

router.post("/register", registerUser);
router.post("/login", userLogin);

router.get("/", getUser);
router.get("/:id", userbyid);
router.put("/:id", updateuser);
router.delete("/:id", deleteuser);

module.exports = router;