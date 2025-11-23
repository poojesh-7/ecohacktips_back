const router = require("express").Router();
const auth = require("../middleware/auth");
const {
  createHackController,
  getHacksByTypeController,
  getHackBySlugController,
  likeHackController,
  dislikeHackController,
  updateHackController,
  deleteHackController,
} = require("../controllers/hackController");

router.post("/createhack", auth, createHackController);
router.get("/type/:type", getHacksByTypeController);
router.get("/slug/:slug/view", getHackBySlugController);
router.post("/slug/:slug/like", auth, likeHackController);
router.post("/slug/:slug/dislike", auth, dislikeHackController);
router.patch("/update/:slug", auth, updateHackController);
router.delete("/delete/:slug", auth, deleteHackController);

module.exports = router;
