///////////////// Part1 \\\\\\\\\\\\\\\\
////////////////////////////////////////
///////////////// Q1 \\\\\\\\\\\\\\\\
// const express = require("express");
// const fs = require("fs");
// const path = require("path");
// const app = express();
// app.use(express.json());
/////////////=>
// const usersFilePath = path.join(__dirname, "users.json");

// const readUsers = () => {
//   const data = fs.readFileSync(usersFilePath, "utf-8");
//   return JSON.parse(data);
// };

// const writeUsers = (users) => {
//   fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
// };

/////////////=>

// =====>  1 - Add user
// app.post("/addUser", (req, res, next) => {
//   const users = readUsers();

//   let { name, age, email } = req.body;

//   const isExist = users.find((user) => user.email === email);
//   if (isExist) {
//     return res.status(409).json({
//       message: "Email already exists",
//     });
//   }
//   const id = users.length ? users[users.length - 1].id + 1 : 1;

//   users.push({ id, name, age, email });
//   writeUsers(users);

//   res.status(201).json({
//     message: "User added successfully",
//   });
// });
//////////////

// =====>  2 -  Update User
// app.patch("/updateUser/:id", (req, res, next) => {
//   const users = readUsers();
//   let { id } = req.params;

//   let userIndex = users.findIndex((user) => user.id == id);
//   if (userIndex == -1) {
//     res.json({ message: "user id not found" });
//   }
//   const { name, age, email } = req.body;

//   if (name !== undefined) users[userIndex].name = name;
//   if (age !== undefined) users[userIndex].age = age;
//   if (email !== undefined) users[userIndex].email = email;

//   writeUsers(users);
//   res.json({ message: "user updated successfully" });
// });
//////////////
// =====>  3 -  Delet User
// app.delete("/deletUser/:id", (req, res, next) => {
//   const users = readUsers();
//   let { id } = req.params;
//   let userIndex = users.findIndex((user) => user.id == id);
//   if (userIndex === -1) {
//     return res.json({ message: "user id not found" });
//   }
//   users.splice(userIndex, 1);
//   writeUsers(users);

//   res.json({ message: "user deleted" });
// });
//////////////
// =====>  4 -  gets  user name
// app.get("/get-user-by-id/:id", (req, res, next) => {
//   const users = readUsers();
//   let { id } = req.params;
//   let user = users.find((user) => user.id == id);
//   if (!user) {
//     return res.json({ error: "User not found" });
//   }
//   res.json({ message: "User found", user });
// });
//////////////

// =====>  5 -  gets all users
// app.get("/getAllUsers", (req, res, next) => {
//   const users = readUsers();
//   res.status(200).json({ users });
// });
////////////
// =====>  6 - filters users by minimum age
// app.get("/user/filter", (req, res, next) => {
//   const users = readUsers();

//   const { minAge } = req.query;
//   if (!minAge) {
//     return res.status(400).json({
//       message: "minAge query is required",
//     });
//   }

//   const filteredUsers = users.filter((user) => user.age >= Number(minAge));

//   if (!filteredUsers.length) {
//     return res.status(404).json({
//       message: "no user found",
//     });
//   }

//   res.status(200).json(filteredUsers);
// });
//////////////
// =====>  7 -  get  user by name
// app.get("/user/getByName", (req, res, next) => {
//   const users = readUsers();

//   const { name } = req.query;

//   if (!name) {
//     return res.status(400).json({
//       message: "name query is required",
//     });
//   }

//   const user = users.find(
//     user => user.name.toLowerCase() === name.toLowerCase()
//   );

//   if (!user) {
//     return res.status(404).json({
//       message: "User name not found.",
//     });
//   }

//   res.status(200).json(user);
// });
//////////////
/// error 404
// app.use((req, res) => {
//   res.status(404).json({
//     message: "not found page",
//   });
// });
/// error 404

// app.listen(3000, (res, req) => {
//   console.log("serever is runnsdsding on port 3000");
// });
///////////////// Part 2 \\\\\\\\\\\\\\\\
////////////////////////////////////////