const express = require("express");
const app = express();

const database = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRoutes = require('./routes/auth');
const blogRoutes = require('./routes/blog')
const { notFound, errorHandler } = require("./middlewares/errorHandler");

require("dotenv").config();

const PORT = process.env.PORT || 3000;

//DB connection
database.connect();

// middlewares 
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({extended:true, limit:"16kb"}))
app.use(cookieParser());
app.use(
  cors({
    origin: '*',
    credentials: false,
  })
);

app.use("/api/auth" , authRoutes);
app.use("/api/blog" , blogRoutes);



app.use(notFound);
app.use(errorHandler);

app.get("/" , (req, res) => {
 res.send(`Server is running at PORT ${PORT}`);
})

app.listen(PORT , () => {
    console.log(`Server running at PORT ${PORT}`);
})
