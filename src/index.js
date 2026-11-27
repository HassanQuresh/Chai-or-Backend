import "dotenv/config"
import { connectDB } from "./db/db.js";
import { app } from "./app.js";
connectDB().then(() => {
  app.on("error", (error) => {
    console.error("Express server error: ", error);
    throw error;
  });
  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`Server is running at port: ${port}`);
  });
}).catch((error) => {
  console.log("MongoDB connection error!!!", error);
});