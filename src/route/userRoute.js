const router = require("express").Router();
const auth = require("../middleware/auth");

const {
  registerController,
  oauthController,
  profileController,
  updateUserController,
  logoutController,
  deleteUserController,
} = require("../controllers/userController");

router.post("/register", registerController);
router.post("/oauth", oauthController);
router.get("/profile", auth, profileController);
router.patch("/updateuser", auth, updateUserController);
router.post("/logout", auth, logoutController);
router.delete("/deleteuser", auth, deleteUserController);

module.exports = router;
