var Express = require("express");
var Mongoclient = require("mongodb").MongoClient;
var cors = require("cors");
const multer = require("multer");
const upload = multer(); // Initialize multer
const { ObjectId } = require("mongodb");

var app = Express();
app.use(cors({ origin: "http://localhost:8100" }));
cors();

var CONNECTION_STRING =
  "mongodb+srv://admin:admin@cluster0.8pr48nf.mongodb.net/?retryWrites=true&w=majority";

var DATABASENAME = "petdatabase";
var database;

app.listen(3000, () => {
  Mongoclient.connect(CONNECTION_STRING, (error, client) => {
    database = client.db(DATABASENAME);
    console.log("Success connection on port:3000");
  });
});

app.get("/api/pet/pet-list", (request, response) => {
  database
    .collection("pet")
    .find({})
    .toArray((error, result) => {
      response.send(result);
    });
});

app.get("/api/pet/pet-details/:id", (request, response) => {
  const petId = request.params.id; // Extracting the ID from the request URL
  database
    .collection("pet")
    .findOne({ _id: ObjectId(petId) }, (error, result) => {
      if (error) {
        response.status(500).send("Error retrieving pet details");
      } else if (!result) {
        response.status(404).send("Pet not found");
      } else {
        response.json(result); // Send pet details as JSON response
      }
    });
});

app.post("/api/pet/addPet", multer().none(), (request, response) => {
  database.collection("pet").count({}, function (error, numOfDocs) {
    database.collection("pet").insertOne({
      id: (numOfDocs + 1).toString(),
      name: request.body.name,
      species: request.body.species,
      shelter: request.body.shelter,
      owner: request.body.owner,
    });
    response.json("Added Succesfully");
  });
});

app.delete("/api/pet/DeletePet", (request, response) => {
  database.collection("pet").deleteOne({
    id: request.query.id,
  });
  response.json("Delete Successfully");
});
// Assuming you've already required necessary modules like Express, MongoDB, etc.

// Define a user controller object
const userController = {};

// Route for registering a new user
userController.registerUser = (req, res) => {
  // Extract user data from request body
  const { username, email, password } = req.body;

  // Perform validation if necessary

  // Example MongoDB insert operation
  database.collection("users").insertOne({
    username,
    email,
    password,
  }, (error, result) => {
    if (error) {
      res.status(500).json({ error: "Failed to register user" });
    } else {
      res.json({ message: "User registered successfully", user: result.ops[0] });
    }
  });
};

// Route for logging in a user
userController.loginUser = (req, res) => {
  // Extract login credentials from request body
  const { email, password } = req.body;

  // Perform authentication logic
  // Example MongoDB find operation
  database.collection("users").findOne({ email, password }, (error, user) => {
    if (error) {
      res.status(500).json({ error: "Failed to authenticate user" });
    } else if (!user) {
      res.status(404).json({ error: "User not found or invalid credentials" });
    } else {
      // User authenticated successfully
      res.json({ message: "User authenticated successfully", user });
    }
  });
};

// Route for retrieving user profile
userController.getUserProfile = (req, res) => {
  const userId = req.params.id; // Extract user ID from request parameters

  // Example MongoDB find operation to retrieve user profile
  database.collection("users").findOne({ _id: ObjectId(userId) }, (error, user) => {
    if (error) {
      res.status(500).json({ error: "Failed to fetch user profile" });
    } else if (!user) {
      res.status(404).json({ error: "User not found" });
    } else {
      res.json(user);
    }
  });
};

// Export the user controller object
module.exports = userController;

