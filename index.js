// Class Four
// middleware
// middleware aik asa feature ha jo do cheezo k between conversition karwa ta  ha 
// Express  k  ander middleware parser hai aik libary  body parser wala wo express k pas ha  na import karo na export karo 
// Express.json() aik function aik midddleware ha 
// middleware ma express ma use ka word use karty hn  use pehly sy bani h aab us ko use karna ha 
// middleware aik normal function ha 
// middleware ma aik parameter hota next  JS ne bnae ha  next ko call karen gay tou next wala kam chaly ga 
// aik or middleware ha  ha jis ma ham jis  ma next function ko call nhai karty hn Application level middleware ha


import express from "express"

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  console.log('DateNow for middleware', Date.now());

  next()
})

let users = [];
app.get("/", (req, res) => {
  res.json({
    message: "seccesfully run",
    data: users,
  });
});

app.post("/create", (req, res) => {
  console.log("req.body -->", req.body);
  users.push({ ...req.body, id: Date.now() });
  const data = { ...req.body, id: Date.now() };

  const { email } = req.body;

  res.json({
    message: "user created successfully",
    user: data,
    date: Date.now()
  });
});

app.put("/edit/:hello", (req, res) => {
  //  console.log(req.params.hello);
  const { hello } = req.params;
  const data = req.body;
  res.json({
    message: "user edited successfully",
  });
});



app.listen(3000, () => {
  console.log("server is runnning");
});

//delete

// app.delete('/delete-user/:id', (req, res) => {
//   // URL sy id nekalna 
//   const { id } = req.params
//   console.log('id--->',id);
//   const findUser = users.findIndex((user) => user.id == id);
//   // const userId = Number(id);
//   // Array ma us user ko delete karna 
//   // ham filter ka use karty hn taak id k ilawa baki sb delete ho jay
//   users = users.filter(user => user.id !== userId)

//   // Response bhejna
//   res.json({
//     message: "User deleted successfully",
//     remainingUsers: users
//   });
// })























// //Delete request (delete data)
// app.delete("/create/:id", (req, res) => {
//   const { id } = req.params;
//   //find user by id
//   const findUser = users.findIndex((user) => user.id == id);
//   console.log(findUser);

//   //if user exits or not
//   if (findUser === -1) {
//     return res.json({
//       message: "User not found ",
//     });
//   }

//   //filter user
//   users = users.filter((user)=> user.id != id)

//   res.json({
//     message: "User deleted successfully",
//     data: users
//   });
// });














app.delete("/delete/:id", (req, res) => {
  const { id } = req.params; // This comes as a STRING
  const userId = Number(id); // Convert to NUMBER to match your stored IDs
  
  //find user by id
  const findUser = users.findIndex((user) => user.id === userId); // Use === for strict comparison
  console.log(findUser);

  //if user exists or not
  if (findUser === -1) {
    return res.json({
      message: "User not found ",
    });
  }

  //filter user - compare with number
  users = users.filter((user) => user.id !== userId); // Use !==

  res.json({
    message: "User deleted successfully",
    data: users
  });
});










///// Express start//////

// MongoDB
// Frontend ko database connect karty hn  like supabase { supabase hamra sql database ha}
// DataBase aik teachnology ha  postgress ,Sql , Nosql
// Database do tarh k hoty hn
// Sql and Nosql

// Sql
// Sql  data ko table form  ma store karta organized form ma  hota ha or esaily ham  data ko handle kar sakty hn

// Nosql
// data  ko table form ma store nahi karty hn   no colums hoty hn

// MongoDB
// MongoDB database ha  is ma table or colums naho hoty hn  mongodb ma collections hoti hn  aik doucement hota ha
// jesy ham  BSON kahty hn  {binary  sscript notation hai ha }
// Momgodb ma ham script nhai likhty hn
// MongoDB ma unorganized form data store karty hn  us ko control kare k ley express ka use karty hn
// Mongo DB ki scalibility achi hoti ha  Thousand of people use karen tou koi effect nhai parhta ha
// Mongodb ma ham moogosse aik popular   [ OBM]  object data modeling ha data k modeling k ley use karty hn
// Query buliding ham  special cheez k ley use karty hn  