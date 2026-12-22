// // require('dotenv').config();

// // const express = require("express");
// // const mongoose = require("mongoose");
// // const bodyParser = require('body-parser');
// // const cors = require('cors');
// // const PORT = process.env.PORT || 3005;
// // const uri = process.env.MONGO_URL;
// // const { HoldingsModel } = require("./model/HoldingsModel");
// // const { PositionsModel } = require("./model/PositionsModel");
// // const { OrdersModel } = require("./model/OrdersModel");
// // const bcrypt = require("bcryptjs");
// // const { UserModel } = require("./model/UserModel");

// // const app = express();

// // app.use(cors({
// //     origin: [
// //         "http://localhost:3000",
// //         "http://localhost:3001"
// //     ],
// //     credentials: true,
// // }));

// // app.use(bodyParser.json());

// // app.use(bodyParser.json());
// // /*app.get('/addHoldings', async (req, res) => {
// //     let tempHoldings = [
// //         {
// //             name: "BHARTIARTL",
// //             qty: 2,
// //             avg: 538.05,
// //             price: 541.15,
// //             net: "+0.58%",
// //             day: "+2.99%",
// //         },
// //         {
// //             name: "HDFCBANK",
// //             qty: 2,
// //             avg: 1383.4,
// //             price: 1522.35,
// //             net: "+10.04%",
// //             day: "+0.11%",
// //         },
// //         {
// //             name: "HINDUNILVR",
// //             qty: 1,
// //             avg: 2335.85,
// //             price: 2417.4,
// //             net: "+3.49%",
// //             day: "+0.21%",
// //         },
// //         {
// //             name: "INFY",
// //             qty: 1,
// //             avg: 1350.5,
// //             price: 1555.45,
// //             net: "+15.18%",
// //             day: "-1.60%",
// //             isLoss: true,
// //         },
// //         {
// //             name: "ITC",
// //             qty: 5,
// //             avg: 202.0,
// //             price: 207.9,
// //             net: "+2.92%",
// //             day: "+0.80%",
// //         },
// //         {
// //             name: "KPITTECH",
// //             qty: 5,
// //             avg: 250.3,
// //             price: 266.45,
// //             net: "+6.45%",
// //             day: "+3.54%",
// //         },
// //         {
// //             name: "M&M",
// //             qty: 2,
// //             avg: 809.9,
// //             price: 779.8,
// //             net: "-3.72%",
// //             day: "-0.01%",
// //             isLoss: true,
// //         },
// //         {
// //             name: "RELIANCE",
// //             qty: 1,
// //             avg: 2193.7,
// //             price: 2112.4,
// //             net: "-3.71%",
// //             day: "+1.44%",
// //         },
// //         {
// //             name: "SBIN",
// //             qty: 4,
// //             avg: 324.35,
// //             price: 430.2,
// //             net: "+32.63%",
// //             day: "-0.34%",
// //             isLoss: true,
// //         },
// //         {
// //             name: "SGBMAY29",
// //             qty: 2,
// //             avg: 4727.0,
// //             price: 4719.0,
// //             net: "-0.17%",
// //             day: "+0.15%",
// //         },
// //         {
// //             name: "TATAPOWER",
// //             qty: 5,
// //             avg: 104.2,
// //             price: 124.15,
// //             net: "+19.15%",
// //             day: "-0.24%",
// //             isLoss: true,
// //         },
// //         {
// //             name: "TCS",
// //             qty: 1,
// //             avg: 3041.7,
// //             price: 3194.8,
// //             net: "+5.03%",
// //             day: "-0.25%",
// //             isLoss: true,
// //         },
// //         {
// //             name: "WIPRO",
// //             qty: 4,
// //             avg: 489.3,
// //             price: 577.75,
// //             net: "+18.08%",
// //             day: "+0.32%",
// //         },
// //     ];
// //     tempHoldings.forEach((item) => {
// //         let newHolding = new HoldingsModel({
// //             name: item.name,
// //             qty: item.qty,
// //             avg: item.avg,
// //             price: item.price,
// //             net: item.net,
// //             day: item.day,
// //         });
// //         newHolding.save();
// //     });
// //     res.send("Done!");
// // });*/
// // //same thing can be done for orders, wishlist and positions

// // app.get('/allHoldings', async (req, res) => {
// //     let allHoldings = await HoldingsModel.find({});
// //     res.json(allHoldings);
// // });
// // app.get('/allPositions', async (req, res) => {
// //     let allPositions = await PositionsModel.find({});
// //     res.json(allPositions);
// // });


// // app.post('/newOrder', async (req, res) => {
// //     try {
// //         const { name, qty, price, mode } = req.body;

// //         const quantity = Number(qty);
// //         const sellingPrice = Number(price);

// //         if (
// //             !name ||
// //             !Number.isInteger(quantity) ||
// //             quantity <= 0 ||
// //             !Number.isFinite(sellingPrice) ||
// //             sellingPrice <= 0 ||
// //             !["BUY", "SELL"].includes(mode)
// //         ) {
// //             return res.status(400).json({
// //                 message: "Invalid order details."
// //             });
// //         }

// //         if (mode === "SELL") {
// //             const stock = await HoldingsModel.findOne({ name });

// //             if (!stock) {
// //                 return res.status(400).json({
// //                     message: "You do not own this stock."
// //                 });
// //             }

// //             if (quantity > stock.qty) {
// //                 return res.status(400).json({
// //                     message: `You only own ${stock.qty} shares.`
// //                 });
// //             }

// //             stock.qty -= quantity;

// //             if (stock.qty === 0) {
// //                 await HoldingsModel.deleteOne({ _id: stock._id });
// //             } else {
// //                 stock.net =
// //                     (((sellingPrice - stock.avg) / stock.avg) * 100)
// //                     .toFixed(2) + "%";

// //                 await stock.save();
// //             }
// //         }

// //         if (mode === "BUY") {
// //             const stock = await HoldingsModel.findOne({ name });

// //             if (stock) {
// //                 const newQty = stock.qty + quantity;

// //                 const newAvg =
// //                     ((stock.avg * stock.qty) +
// //                     (sellingPrice * quantity)) / newQty;

// //                 stock.qty = newQty;
// //                 stock.avg = newAvg;

// //                 await stock.save();
// //             } else {
// //                 const newHolding = new HoldingsModel({
// //                     name,
// //                     qty: quantity,
// //                     avg: sellingPrice,
// //                     price: sellingPrice,
// //                     net: "0.00%",
// //                     day: "0.00%",
// //                 });

// //                 await newHolding.save();
// //             }
// //         }

// //         const newOrder = new OrdersModel({
// //             name,
// //             qty: quantity,
// //             price: sellingPrice,
// //             mode,
// //         });

// //         await newOrder.save();

// //         res.status(201).json({
// //             message: "Order Confirmed!"
// //         });

// //     } catch (error) {
// //         console.error(error);

// //         res.status(500).json({
// //             message: "Something went wrong!"
// //         });
// //     }
// // });



// // app.listen(PORT, () => {
// //     console.log("App started");
// //     // mongoose.connect(uri);
// //     // console.log("DB CONNECTED!");
// //     mongoose.connect(uri)
// //     .then(() => {
// //         console.log("DB CONNECTED!");

// //         app.listen(PORT, () => {
// //             console.log(`App started on port ${PORT}`);
// //         });
// //     })
// //     .catch((err) => {
// //         console.log("Database connection failed:", err);
// //     });
// // });


// require("dotenv").config();

// const express = require("express");
// const mongoose = require("mongoose");
// const bodyParser = require("body-parser");
// const cors = require("cors");
// const bcrypt = require("bcryptjs");
// const cookieParser = require("cookie-parser");
// const jwt = require("jsonwebtoken");

// const { HoldingsModel } = require("./model/HoldingsModel");
// const { PositionsModel } = require("./model/PositionsModel");
// const { OrdersModel } = require("./model/OrdersModel");
// const { UserModel } = require("./model/UserModel");


// const app = express();

// const PORT = process.env.PORT || 3005;
// const uri = process.env.MONGO_URL;

// // Middleware
// app.use(cors({
//     origin: [
//         "http://localhost:3000",
//         "http://localhost:3001"
//     ],
//     credentials: true,
// }));
// app.use(bodyParser.json());
// app.use(cookieParser());


// const authenticateToken = (req, res, next) => {
//     const token = req.cookies.token;

//     if (!token) {
//         return res.status(401).json({
//             message: "Please login first."
//         });
//     }

//     try {
//         const decoded = jwt.verify(
//             token,
//             process.env.JWT_SECRET
//         );

//         req.userId = decoded.userId;
//         next();

//     } catch (error) {
//         return res.status(401).json({
//             message: "Invalid or expired session. Please login again."
//         });
//     }
// };
// // ==========================================
// // SIGNUP API
// // ==========================================

// app.post("/api/auth/signup", async (req, res) => {
//     try {
//         const { name, email, password } = req.body;

//         if (!name || !email || !password) {
//             return res.status(400).json({
//                 message: "All fields are required."
//             });
//         }

//         if (typeof name !== "string" ||
//             typeof email !== "string" ||
//             typeof password !== "string") {
//             return res.status(400).json({
//                 message: "Invalid input."
//             });
//         }

//         if (password.length < 8) {
//             return res.status(400).json({
//                 message: "Password must be at least 8 characters."
//             });
//         }

//         const normalizedName = name.trim();
//         const normalizedEmail = email.trim().toLowerCase();

//         if (!normalizedName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
//             return res.status(400).json({
//                 message: "Please enter a valid name and email."
//             });
//         }

//         const existingUser = await UserModel.findOne({
//             email: normalizedEmail
//         });

//         if (existingUser) {
//             return res.status(409).json({
//                 message: "An account with this email already exists."
//             });
//         }

//         // Hash password before storing it
//         const hashedPassword = await bcrypt.hash(password, 12);

//         const newUser = new UserModel({
//             name: normalizedName,
//             email: normalizedEmail,
//             password: hashedPassword
//         });

//         await newUser.save();

//         return res.status(201).json({
//             message: "Account created successfully!"
//         });

//     } catch (error) {
//         console.error("Signup error:", error);

//         if (error.code === 11000) {
//             return res.status(409).json({
//                 message: "This email is already registered."
//             });
//         }

//         return res.status(500).json({
//             message: "Unable to create account. Please try again."
//         });
//     }
// });



// // ==========================================
// // LOGIN API
// // ==========================================


// app.post("/api/auth/login", async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         if (!email || !password) {
//             return res.status(400).json({
//                 message: "Email and password are required."
//             });
//         }

//         const normalizedEmail = email.trim().toLowerCase();

//         // Find user in MongoDB
//         const user = await UserModel.findOne({
//             email: normalizedEmail
//         });

//         if (!user) {
//             return res.status(401).json({
//                 message: "Invalid email or password."
//             });
//         }

//         // Compare entered password with hashed password
//         const isPasswordValid = await bcrypt.compare(
//             password,
//             user.password
//         );

//         if (!isPasswordValid) {
//             return res.status(401).json({
//                 message: "Invalid email or password."
//             });
//         }

//         // Generate JWT
//         const token = jwt.sign(
//             { userId: user._id },
//             process.env.JWT_SECRET,
//             { expiresIn: "1d" }
//         );

//         // Store JWT in HTTP-only cookie
//         res.cookie("token", token, {
//             httpOnly: true,
//             secure: false, // Use true with HTTPS in production
//             sameSite: "lax",
//             maxAge: 24 * 60 * 60 * 1000
//         });

//         return res.status(200).json({
//             message: "Login successful!",
//             user: {
//                 id: user._id,
//                 name: user.name,
//                 email: user.email
//             }
//         });

//     } catch (error) {
//         console.error("Login error:", error);

//         return res.status(500).json({
//             message: "Unable to login. Please try again."
//         });
//     }
// });


// // ==========================================
// // HOLDINGS API
// // ==========================================

// // app.get("/allHoldings", async (req, res) => {
// //     try {
// //         const allHoldings = await HoldingsModel.find({});
// //         res.json(allHoldings);
// //     } catch (error) {
// //         console.error(error);
// //         res.status(500).json({
// //             message: "Unable to fetch holdings."
// //         });
// //     }
// // });
// app.get("/allHoldings", authenticateToken, async (req, res) => {
//     try {
//         const allHoldings = await HoldingsModel.find({
//             userId: req.userId
//         });

//         res.json(allHoldings);

//     } catch (error) {
//         console.error(error);

//         res.status(500).json({
//             message: "Unable to fetch holdings."
//         });
//     }
// });

// // ==========================================
// // POSITIONS API
// // ==========================================

// app.get("/allPositions", async (req, res) => {
//     try {
//         const allPositions = await PositionsModel.find({});
//         res.json(allPositions);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             message: "Unable to fetch positions."
//         });
//     }
// });

// // ==========================================
// // NEW ORDER API
// // ==========================================

// // app.post("/newOrder", async (req, res) => {
// //     try {
// //         const { name, qty, price, mode } = req.body;

// //         const quantity = Number(qty);
// //         const sellingPrice = Number(price);

// //         if (
// //             !name ||
// //             !Number.isInteger(quantity) ||
// //             quantity <= 0 ||
// //             !Number.isFinite(sellingPrice) ||
// //             sellingPrice <= 0 ||
// //             !["BUY", "SELL"].includes(mode)
// //         ) {
// //             return res.status(400).json({
// //                 message: "Invalid order details."
// //             });
// //         }

// //         if (mode === "SELL") {
// //             const stock = await HoldingsModel.findOne({ name });

// //             if (!stock) {
// //                 return res.status(400).json({
// //                     message: "You do not own this stock."
// //                 });
// //             }

// //             if (quantity > stock.qty) {
// //                 return res.status(400).json({
// //                     message: `You only own ${stock.qty} shares.`
// //                 });
// //             }

// //             stock.qty -= quantity;

// //             if (stock.qty === 0) {
// //                 await HoldingsModel.deleteOne({
// //                     _id: stock._id
// //                 });
// //             } else {
// //                 stock.net =
// //                     (((sellingPrice - stock.avg) / stock.avg) * 100)
// //                     .toFixed(2) + "%";

// //                 await stock.save();
// //             }
// //         }

// //         if (mode === "BUY") {
// //             const stock = await HoldingsModel.findOne({ name });

// //             if (stock) {
// //                 const newQty = stock.qty + quantity;

// //                 const newAvg =
// //                     ((stock.avg * stock.qty) +
// //                     (sellingPrice * quantity)) / newQty;

// //                 stock.qty = newQty;
// //                 stock.avg = newAvg;

// //                 await stock.save();

// //             } else {
// //                 const newHolding = new HoldingsModel({
// //                     name,
// //                     qty: quantity,
// //                     avg: sellingPrice,
// //                     price: sellingPrice,
// //                     net: "0.00%",
// //                     day: "0.00%",
// //                 });

// //                 await newHolding.save();
// //             }
// //         }

// //         const newOrder = new OrdersModel({
// //             name,
// //             qty: quantity,
// //             price: sellingPrice,
// //             mode,
// //         });

// //         await newOrder.save();

// //         res.status(201).json({
// //             message: "Order Confirmed!"
// //         });

// //     } catch (error) {
// //         console.error(error);

// //         res.status(500).json({
// //             message: "Something went wrong!"
// //         });
// //     }
// // });

// app.post("/newOrder", authenticateToken, async (req, res) => {
//     try {
//         const { name, qty, price, mode } = req.body;

//         const quantity = Number(qty);
//         const sellingPrice = Number(price);

//         if (
//             !name ||
//             !Number.isInteger(quantity) ||
//             quantity <= 0 ||
//             !Number.isFinite(sellingPrice) ||
//             sellingPrice <= 0 ||
//             !["BUY", "SELL"].includes(mode)
//         ) {
//             return res.status(400).json({
//                 message: "Invalid order details."
//             });
//         }

//         // Find stock belonging only to the logged-in user
//         const stock = await HoldingsModel.findOne({
//             name,
//             userId: req.userId
//         });

//         if (mode === "SELL") {
//             if (!stock) {
//                 return res.status(400).json({
//                     message: "You do not own this stock."
//                 });
//             }

//             if (quantity > stock.qty) {
//                 return res.status(400).json({
//                     message: `You only own ${stock.qty} shares.`
//                 });
//             }

//             stock.qty -= quantity;

//             if (stock.qty === 0) {
//                 await HoldingsModel.deleteOne({
//                     _id: stock._id,
//                     userId: req.userId
//                 });
//             } else {
//                 await stock.save();
//             }
//         }

//         if (mode === "BUY") {
//             if (stock) {
//                 const newQty = stock.qty + quantity;

//                 const newAvg =
//                     ((stock.avg * stock.qty) +
//                     (sellingPrice * quantity)) / newQty;

//                 stock.qty = newQty;
//                 stock.avg = newAvg;

//                 await stock.save();

//             } else {
//                 const newHolding = new HoldingsModel({
//                     userId: req.userId,
//                     name,
//                     qty: quantity,
//                     avg: sellingPrice,
//                     price: sellingPrice,
//                     net: "0.00%",
//                     day: "0.00%",
//                 });

//                 await newHolding.save();
//             }
//         }

//         const newOrder = new OrdersModel({
//             name,
//             qty: quantity,
//             price: sellingPrice,
//             mode,
//         });

//         await newOrder.save();

//         res.status(201).json({
//             message: "Order Confirmed!"
//         });

//     } catch (error) {
//         console.error(error);

//         res.status(500).json({
//             message: "Something went wrong!"
//         });
//     }
// });


// // ==========================================
// // LOGOUT API
// // ==========================================

// app.post("/api/auth/logout", (req, res) => {
//     res.clearCookie("token", {
//         httpOnly: true,
//         secure: false,
//         sameSite: "lax",
//     });

//     res.status(200).json({
//         message: "Logged out successfully."
//     });
// });

// // ==========================================
// // DATABASE CONNECTION & SERVER START
// // ==========================================

// mongoose.connect(uri)
//     .then(() => {
//         console.log("DB CONNECTED!");

//         app.listen(PORT, () => {
//             console.log(`App started on port ${PORT}`);
//         });
//     })
//     .catch((err) => {
//         console.log("Database connection failed:", err);
//     });



require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");

const app = express();

const PORT = process.env.PORT || 3005;
const uri = process.env.MONGO_URL;

// ==========================================
// MIDDLEWARE
// ==========================================


const allowedOrigins = [
    "http://localhost:3000",
    "http://localhost:3001",
    "https://zerodha-clone-by-mahi.vercel.app",
    "https://zerodha-clone-by-mahi-9wty.vercel.app",
    process.env.FRONTEND_URL,
    process.env.DASHBOARD_URL,
]
    .filter(Boolean)
    .map(origin => origin.trim().replace(/\/$/, ""));

app.use(cors({
    origin: (origin, callback) => {
        console.log("Incoming Origin:", origin);
        console.log("Allowed Origins:", allowedOrigins);

        if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
            return callback(null, true);
        }

        console.log("Blocked Origin:", origin);
        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());


// ==========================================
// AUTHENTICATION MIDDLEWARE
// ==========================================

const authenticateToken = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Please login first."
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.userId = decoded.userId;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired session. Please login again."
        });
    }
};
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Zerodha Clone API is running!"
    });
});
// ==========================================
// SIGNUP API
// ==========================================

app.post("/api/auth/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid input."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters."
            });
        }

        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (
            !normalizedName ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
        ) {
            return res.status(400).json({
                message: "Please enter a valid name and email."
            });
        }

        const existingUser = await UserModel.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = new UserModel({
            name: normalizedName,
            email: normalizedEmail,
            password: hashedPassword
        });

        await newUser.save();

        return res.status(201).json({
            message: "Account created successfully!"
        });

    } catch (error) {
        console.error("Signup error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "This email is already registered."
            });
        }

        return res.status(500).json({
            message: "Unable to create account. Please try again."
        });
    }
});

// ==========================================
// LOGIN API
// ==========================================

// app.post("/api/auth/login", async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         if (!email || !password) {
//             return res.status(400).json({
//                 message: "Email and password are required."
//             });
//         }

//         const normalizedEmail = email.trim().toLowerCase();

//         const user = await UserModel.findOne({
//             email: normalizedEmail
//         });

//         if (!user) {
//             return res.status(401).json({
//                 message: "Invalid email or password."
//             });
//         }

//         const isPasswordValid = await bcrypt.compare(
//             password,
//             user.password
//         );

//         if (!isPasswordValid) {
//             return res.status(401).json({
//                 message: "Invalid email or password."
//             });
//         }

//         if (!process.env.JWT_SECRET) {
//             throw new Error("JWT_SECRET is missing from .env");
//         }

//         const token = jwt.sign(
//             { userId: user._id },
//             process.env.JWT_SECRET,
//             { expiresIn: "1d" }
//         );

//         res.cookie("token", token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === "production",
//             sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
//             maxAge: 24 * 60 * 60 * 1000
//         });

//         return res.status(200).json({
//             message: "Login successful!",
//             user: {
//                 id: user._id,
//                 name: user.name,
//                 email: user.email
//             }
//         });

//     } catch (error) {
//         console.error("Login error:", error);

//         return res.status(500).json({
//             message: "Unable to login. Please try again."
//         });
//     }
// });

app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await UserModel.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing from .env");
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            path: "/",
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            message: "Login successful!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Unable to login. Please try again."
        });
    }
});

// ==========================================
// GET LOGGED-IN USER PROFILE API
// ==========================================

app.get("/api/auth/me", authenticateToken, async (req, res) => {
    try {
        const user = await UserModel.findById(req.userId)
            .select("-password");

        if (!user) {
            return res.status(401).json({
                message: "User not found. Please login again."
            });
        }

        return res.status(200).json({
            message: "User authenticated successfully.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Fetch profile error:", error);

        return res.status(500).json({
            message: "Unable to fetch user profile."
        });
    }
});

// ==========================================
// LOGOUT API
// ==========================================

// app.post("/api/auth/logout", (req, res) => {
//     res.clearCookie("token", {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === "production",
//         sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
//     });

//     return res.status(200).json({
//         message: "Logged out successfully."
//     });
// });

app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        path: "/"
    });

    return res.status(200).json({
        message: "Logged out successfully."
    });
});

// ==========================================
// HOLDINGS API
// ==========================================

app.get("/allHoldings", authenticateToken, async (req, res) => {
    try {
        const allHoldings = await HoldingsModel.find({
            userId: req.userId
        });

        return res.json(allHoldings);

    } catch (error) {
        console.error("Holdings error:", error);

        return res.status(500).json({
            message: "Unable to fetch holdings."
        });
    }
});

// ==========================================
// POSITIONS API
// ==========================================

app.get("/allPositions", async (req, res) => {
    try {
        const allPositions = await PositionsModel.find({});

        return res.json(allPositions);

    } catch (error) {
        console.error("Positions error:", error);

        return res.status(500).json({
            message: "Unable to fetch positions."
        });
    }
});

// ==========================================
// NEW ORDER API
// ==========================================

app.post("/newOrder", authenticateToken, async (req, res) => {
    try {
        const { name, qty, price, mode } = req.body;

        const quantity = Number(qty);
        const sellingPrice = Number(price);

        if (
            !name ||
            !Number.isInteger(quantity) ||
            quantity <= 0 ||
            !Number.isFinite(sellingPrice) ||
            sellingPrice <= 0 ||
            !["BUY", "SELL"].includes(mode)
        ) {
            return res.status(400).json({
                message: "Invalid order details."
            });
        }

        const stock = await HoldingsModel.findOne({
            name,
            userId: req.userId
        });

        if (mode === "SELL") {
            if (!stock) {
                return res.status(400).json({
                    message: "You do not own this stock."
                });
            }

            if (quantity > stock.qty) {
                return res.status(400).json({
                    message: `You only own ${stock.qty} shares.`
                });
            }

            stock.qty -= quantity;

            if (stock.qty === 0) {
                await HoldingsModel.deleteOne({
                    _id: stock._id,
                    userId: req.userId
                });
            } else {
                await stock.save();
            }
        }

        if (mode === "BUY") {
            if (stock) {
                const newQty = stock.qty + quantity;

                const newAvg =
                    ((stock.avg * stock.qty) +
                        (sellingPrice * quantity)) / newQty;

                stock.qty = newQty;
                stock.avg = newAvg;

                await stock.save();

            } else {
                const newHolding = new HoldingsModel({
                    userId: req.userId,
                    name,
                    qty: quantity,
                    avg: sellingPrice,
                    price: sellingPrice,
                    net: "0.00%",
                    day: "0.00%",
                });

                await newHolding.save();
            }
        }

        const newOrder = new OrdersModel({
            userId: req.userId,
            name,
            qty: quantity,
            price: sellingPrice,
            mode,
        });

        await newOrder.save();

        return res.status(201).json({
            message: "Order Confirmed!"
        });

    } catch (error) {
        console.error("New order error:", error);

        return res.status(500).json({
            message: "Something went wrong!"
        });
    }
});

// ==========================================
// ALL ORDERS API
// ==========================================

app.get("/allOrders", authenticateToken, async (req, res) => {
    try {
        const allOrders = await OrdersModel.find({
            userId: req.userId
        }).sort({ createdAt: -1 });

        return res.status(200).json(allOrders);

    } catch (error) {
        console.error("Fetch orders error:", error);

        return res.status(500).json({
            message: "Unable to fetch orders."
        });
    }
});

// ==========================================
// DATABASE CONNECTION & SERVER START
// ==========================================

mongoose.connect(uri)
    .then(() => {
        console.log("DB CONNECTED!");

        app.listen(PORT, () => {
            console.log(`App started on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("Database connection failed:", err);
    });
