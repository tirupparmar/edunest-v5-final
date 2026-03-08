const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const app = express();
const userRoutes = require("./routes/user");
const profileRoutes = require("./routes/profile");
const courseRoutes = require("./routes/Course");
const paymentRoutes = require("./routes/Payments");
const contactUsRoute = require("./routes/Contact");
const adminRoutes = require("./routes/Admin");
const database = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { cloudinaryConnect } = require("./config/cloudinary");
const fileUpload = require("express-fileupload");

const PORT = process.env.PORT || 4000;

database.connect();
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: "*", credentials: false }));
app.use(fileUpload({ useTempFiles: true, tempFileDir: "/tmp/" }));
cloudinaryConnect();

app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/reach", contactUsRoute);
app.use("/api/v1/admin", adminRoutes)
const commentRoutes = require("./routes/Comment")
app.use("/api/v1/comments", commentRoutes)
const announcementRoutes = require("./routes/Announcement")
const studentNoteRoutes = require("./routes/StudentNote")
const wishlistRoutes = require("./routes/Wishlist")
app.use("/api/v1/announcements", announcementRoutes)
app.use("/api/v1/notes", studentNoteRoutes)
app.use("/api/v1/wishlist", wishlistRoutes)
const certificateRoutes = require("./routes/Certificate")
app.use("/api/v1/certificate", certificateRoutes)

const seedRoutes = require("./routes/Seed")
app.use("/api/v1/seed", seedRoutes);

app.get("/", (req, res) => {
  return res.json({ success: true, message: "EduNest API is running..." });
});

app.listen(PORT, () => {
  console.log(`EduNest server running on port ${PORT}`);
});
