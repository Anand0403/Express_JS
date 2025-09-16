// const express = require('express'); //import express module as a function

// const app = express(); // here app is basically the object

// const port = 3000; // port number


// // Start server
// // listening for the incoming reuest
// app.listen(port, () => {
//     console.log(`Server running at http://localhost:${port}`);
// });


// // ** General Route
// // app.use((req,res) => {
// //     // console.log(req);
// //     console.log("Request recieved");
// //     // res.send({
// //     //     name:"Anand",
// //     //     role:"Software Engineer"
// //     // });

// //     let code = "<h1>Fruits</h1><ul><li>Apple</li><li>Orange</li></ul>";
// //     res.send(code);
// // });


// app.get("/", (req,res) => {
//     console.log("Request recieved");
//     res.send("you contacted the root path")
// });

// app.get("/apple", (req,res) => {
//     console.log("Request recieved");
//     res.send("you contacted apple path");
// });
// app.get("/bannana", (req,res) => {
//     console.log("Request recieved");
//     res.send("you contacted bannana path");
// });
// app.use((req, res) => {
//     res.status(404).send("This route does not exist");
// });




// ** Same one

const express = require('express');   // Import Express
const app = express();               // Create an Express app
const port = 8080;                   // Define port

// Start the server
// match route and response

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

// Using the PATH PARAMETERS

app.get("/:username/:id", (req, res) => {
    console.log("Request recieved");
    let {username,id} = req.params;
    res.send(`welcome to page @${username}`);
});


// Using the QUERY STRINGS
app.get("/search",(req,res) => {
    let {q} = req.query;
    if(!q)res.send("no result");
    res.send(`Search for the result: ${q}`);
})
