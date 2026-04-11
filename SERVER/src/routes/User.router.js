const { Router } = require("express");
const {
  clerkWebhookHandler,
  getLoggedInUser,
  getAllUsers,
  updateUserRole,
  deleteUser,
} = require("../controller/user.controller");

const userRouter = Router();

// http:localhost:4000/api/v1/user/clerk-webhook
userRouter.post("/clerk-webhook", clerkWebhookHandler);
userRouter.get("/me", getLoggedInUser);
userRouter.get("/find", getAllUsers);
userRouter.patch("/update-role/:userId", updateUserRole);
userRouter.delete("/delete/:id", deleteUser);

module.exports = userRouter;
