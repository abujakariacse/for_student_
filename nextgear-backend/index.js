import "dotenv/config";
import express from "express";
import cors from "cors";
import { MongoClient, ObjectId } from "mongodb";
import Stripe from "stripe";
import { createRemoteJWKSet, jwtVerify } from "jose";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const app = express();
const port = process.env.port || 8080;

// middleware
app.use(cors());
app.use(express.json());

const client = new MongoClient(process.env.MONGODB_URL, {
  serverSelectionTimeoutMS: 10000,
  connectTimeoutMS: 10000,
  maxPoolSize: 10,
  minPoolSize: 0,
});

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err);
    throw err;
  }
}

const connectedClient = await connectToMongoDB();

const db = connectedClient.db("NextGear");
const users = db.collection("user");
const equipments = db.collection("equipments");
const favorites = db.collection("favorites");
const bookings = db.collection("bookings");

// middleware verification

let cachedJWKS;
function getJWKS() {
  if (!cachedJWKS) {
    cachedJWKS = createRemoteJWKSet(
      new URL(`${process.env.FRONTEND_URL}/api/auth/jwks`),
    );
  }
  return cachedJWKS;
}

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  // console.log("authHeader:", authHeader);
  if (!authHeader) {
    return res.status(401).send({ msg: "No token" });
  }

  const token = authHeader.split(" ")[1];
  console.log(token);
  if (!token || token === "undefined") {
    return res.status(401).send({ msg: "Falsy token" });
  }

  try {
    const { payload } = await jwtVerify(token, getJWKS());
    console.log(payload);
    req.user = payload;
    next();
  } catch (error) {
    console.error("JWT verification failed:", error);
    const isJwtError =
      error?.code?.startsWith?.("ERR_JWT_") ||
      error?.code?.startsWith?.("ERR_JWS_");
    return res
      .status(isJwtError ? 401 : 500)
      .send({ msg: isJwtError ? "Unauthorized" : "Unauthorized or Server Error" });
  }
};

const verifyAdmin = async (req, res, next) => {
  if (req.user.userRole !== "admin") {
    return res.status(403).send({ msg: "Forbidden" });
  }
  next();
};

const verifyOwner = async (req, res, next) => {
  if (req.user.userRole !== "owner") {
    return res.status(403).send({ msg: "Forbidden" });
  }
  next();
};

const verifyCustomer = async (req, res, next) => {
  if (req.user.userRole !== "customer") {
    return res.status(403).send({ msg: "Forbidden" });
  }
  next();
};

const verifyCustomerOrOwner = async (req, res, next) => {
  if (req.user.userRole !== "customer" && req.user.userRole !== "owner") {
    return res.status(403).send({ msg: "Forbidden" });
  }
  next();
};

const verifyOwnerOrAdmin = async (req, res, next) => {
  if (req.user.userRole !== "owner" && req.user.userRole !== "admin") {
    return res.status(403).send({ msg: "Forbidden" });
  }
  next();
};

app.get("/", (req, res) => {
  res.send("NextGear Backend is working!");
});

// users

app.get("/users", verifyToken, verifyAdmin, async (req, res) => {
  const result = await users
    .find(
      {},
      {
        projection: {
          name: 1,
          email: 1,
          userRole: 1,
          image: 1,
          createdAt: 1,
        },
      },
    )
    .toArray();

  res.send(result);
});

app.get("/users/:id", verifyToken, async (req, res) => {
  const id = req.params.id;
  if (!ObjectId.isValid(id)) {
    return res.json(null);
  }
  const result = await users.findOne(
    { _id: new ObjectId(id) },
    { projection: { name: 1, email: 1, image: 1 } },
  );
  res.json(result ?? null);
});

app.patch("/update-userRole/:id", verifyToken, verifyAdmin, async (req, res) => {
  const id = req.params.id;

  const result = await users.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: { userRole: req.body.userRole },
    },
  );

  res.send(result);
});

// equipments

app.post("/add-equipment", verifyToken, verifyOwner, async (req, res) => {
  const data = req.body;
  const result = await equipments.insertOne(data);
  res.send(result);
});

app.get("/equipments", async (req, res) => {
  console.log("req.query", req.query);
  const query = { status: "Approved" };
  if (req.query) {
    if (req.query.ownerId) {
      query.ownerId = req.query.ownerId;
    }

    if (req.query.category) {
      query.category = req.query.category;
    }

    if (req.query.availableQuantity === "low-stock") {
      query.availableQuantity = { $gte: 1, $lte: 5 };
    }

    if (req.query.availableQuantity === "full-stock") {
      query.availableQuantity = { $gt: 5 };
    }

    if (req.query.rentalType) {
      query.rentalType = req.query.rentalType;
    }

    // Price range filter
    if (req.query.minPrice || req.query.maxPrice) {
      query.rentalPrice = {};

      if (req.query.minPrice) {
        query.rentalPrice.$gte = Number(req.query.minPrice);
      }

      if (req.query.maxPrice) {
        query.rentalPrice.$lte = Number(req.query.maxPrice);
      }
    }
    // search
    if (req.query.search) {
      query.$or = [
        { location: { $regex: req.query.search, $options: "i" } },
        { name: { $regex: req.query.search, $options: "i" } },
      ];
    }
  }

  // sort
  let sortOption = {};
  if (req.query.sort) {
    if (req.query.sort === "price-asc") {
      sortOption = { rentalPrice: 1 };
    }

    if (req.query.sort === "price-desc") {
      sortOption = { rentalPrice: -1 };
    }

    if (req.query.sort === "newest") {
      sortOption = { createdAt: -1 };
    }

    if (req.query.sort === "oldest") {
      sortOption = { createdAt: 1 };
    }
  }

  let equipLimit = 0;
  if (req.query.limit) {
    equipLimit = Number(req.query.limit);
  }

  console.log("Query", query);
  const result = await equipments.find(query).sort(sortOption).limit(equipLimit).toArray();

  res.send(result);
});

app.get("/equipments/:id", verifyToken, async (req, res) => {
  const id = req.params.id;
  if (!ObjectId.isValid(id)) {
    return res.status(404).json(null);
  }
  const result = await equipments.findOne({ _id: new ObjectId(id), status: "Approved" });
  // console.log(result);
  if (!result) {
    return res.status(404).json(null);
  }
  res.json(result);
});

app.get("/owner-equipments", verifyToken, verifyOwner, async (req, res) => {
  const result = await equipments.find({ ownerId: req.user.id }).toArray();
  res.send(result);
});

app.delete("/delete-equipment/:id", verifyToken, verifyOwnerOrAdmin, async (req, res) => {
  const id = req.params.id;
  const query =
    req.user.userRole === "admin"
      ? { _id: new ObjectId(id) }
      : { _id: new ObjectId(id), ownerId: req.user.id };

  const result = await equipments.deleteOne(query);
  res.send(result);
});

app.patch("/update-equipment/:id", verifyToken, verifyOwnerOrAdmin, async (req, res) => {
  const id = req.params.id;
  const query =
    req.user.userRole === "admin"
      ? { _id: new ObjectId(id) }
      : { _id: new ObjectId(id), ownerId: req.user.id };

  const result = await equipments.updateOne(query, { $set: req.body });
  res.send(result);
});

app.get("/all-equipments", verifyToken, verifyAdmin, async (req, res) => {
  const result = await equipments.find().toArray();
  res.send(result);
});

app.patch("/update-equipment-status/:id", verifyToken, verifyAdmin, async (req, res) => {
  const id = req.params.id;
  const result = await equipments.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        status: req.body.status,
      },
    },
  );
  res.send(result);
});

// favorites

app.post("/add-favorite", verifyToken, verifyCustomer, async (req, res) => {
  const data = req.body;
  const existingFav = await favorites.findOne({
    equipmentId: data.equipmentId,
    customerId: data.customerId,
  });

  if (existingFav) {
    return res.status(409).send({
      msg: "Already added to your favorites!",
    });
  }
  const result = await favorites.insertOne(data);
  res.send(result);
});

app.get("/my-favorites", verifyToken, verifyCustomer, async (req, res) => {
  const result = await favorites.find({ customerId: req.user.id }).toArray();
  // console.log(result)
  res.send(result);
});

app.delete("/delete-favEquip/:id", verifyToken, verifyCustomer, async (req, res) => {
  const id = req.params.id;
  const result = await favorites.deleteOne({ _id: new ObjectId(id), customerId: req.user.id });
  res.send(result);
});

// bookings

app.post("/verified-bookings", verifyToken, verifyCustomer, async (req, res) => {
  const { sessionId } = req.body;
  if (!sessionId) {
    return res.send({ success: false, msg: "Session ID is required" });
  }

  const {
    status,
    payment_status,
    payment_intent,
    metadata,
    customer_email,
    amount_total,
    currency,
  } = await stripe.checkout.sessions.retrieve(sessionId);

  if (status === "complete" && payment_status === "paid") {
    const existingSessionId = await bookings.findOne({ sessionId: sessionId });
    if (existingSessionId) {
      return res.send({ success: false, msg: "Duplicate sessionId!" });
    }

    const bookingData = {
      sessionId,
      status,
      payment_status,
      payment_intent,
      metadata,
      customer_email,
      paid_amount: amount_total / 100,
      currency,
      payment_date: new Date(),
    };
    const result = await bookings.insertOne(bookingData);
    res.send({ succeess: true, msg: "Payment and Booking successfull!", result });
  }

  res.send({ success: false, msg: "payment verification failed" });
});

app.get("/rentals", verifyToken, verifyCustomerOrOwner, async (req, res) => {
  const result = await bookings
    .find({
      $or: [{ "metadata.customerId": req.user.id }, { "metadata.ownerId": req.user.id }],
    })
    .toArray();

  res.send(result);
});

app.get("/all-rentals", verifyToken, verifyAdmin, async (req, res) => {
  const result = await bookings.find().toArray();
  res.send(result);
});

// owner dashboard info

app.get("/owner-dashboard-info", verifyToken, verifyOwner, async (req, res) => {
  const totalEquipments = await equipments.countDocuments({ ownerId: req.user.id });
  const approvedEquipments = await equipments.countDocuments({
    ownerId: req.user.id,
    status: "Approved",
  });
  const pendingEquipments = await equipments.countDocuments({
    ownerId: req.user.id,
    status: "Pending",
  });

  const money = await bookings
    .aggregate([
      { $match: { "metadata.ownerId": req.user.id } },
      {
        $group: {
          _id: null,
          totalEarnings: { $sum: "$paid_amount" },
          totalBookings: { $sum: 1 },
        },
      },
    ])
    .toArray();

  const totalEarnings = money[0]?.totalEarnings ?? 0;
  const totalBookings = money[0]?.totalBookings ?? 0;
  res.send({
    totalEquipments,
    approvedEquipments,
    pendingEquipments,
    totalEarnings,
    totalBookings,
  });
});

app.get("/admin-dashboard-info", verifyToken, verifyAdmin, async (req, res) => {
  const totalUsers = await users.countDocuments();
  const totalCustomers = await users.countDocuments({ userRole: "customer" });
  const totalOwners = await users.countDocuments({ userRole: "owner" });
  const totalEquipments = await equipments.countDocuments();
  const pendingEquipments = await equipments.countDocuments({ status: "Pending" });

  const money = await bookings
    .aggregate([
      {
        $group: {
          _id: null,
          totalEarnings: { $sum: "$paid_amount" },
          totalBookings: { $sum: 1 },
        },
      },
    ])
    .toArray();

  const totalEarnings = money[0]?.totalEarnings ?? 0;
  const totalBookings = money[0]?.totalBookings ?? 0;
  res.send({
    totalUsers,
    totalCustomers,
    totalOwners,
    totalEquipments,
    pendingEquipments,
    totalEarnings,
    totalBookings,
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

export default app;
