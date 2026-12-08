import express from "express"
import { registerUser } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
const router = express.Router();
router.route("/register").post(upload.fields(
  [{
    name: "Avatar",
    maxCount: 1
  }, {
    name: "Coverimage",
    maxCount: 1
  }]
), registerUser);
export default router;