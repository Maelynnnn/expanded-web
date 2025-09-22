<link rel="stylesheet" type="text/css" href="server.css"></link>

const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'));

//let visitors = 0;
let visitorID = "";
let adj = ["Silent", "Blue", "Red", "Hidden", "Shiny", "Lonely", "Bright", "Shadow", "Floating", "Wild", "Gentle", "Brave", "Fading", "Rising", "Fallen", "Quiet", "Noisy", "Broken", "Secret", "Crystal", "Burning", 
"Frozen", "Endless", "Tiny", "Giant", "Soft", "Sharp", "Distant", "Close", "Empty", "Full"];
let noun = ["Tiger", "Elephant", "Cheetah", "Panda", "Eagle", "Shark", "Wolf", "Fox", "Hawk", "Lion", "Dragon", "Fox", "River", "Cloud", "Star", "Leaf", "Echo", "Moon", "Stone", "Flame", "Bird", "Sky", "Storm", "Wave", "Field", "Rain", "Wind"];

app.get('/', (req, res) => {
//   visitors = visitors + 1;
//   visitorID = visitorID + "," + req.ip + " visited";
    visitorID = adj[Math.floor(Math.random() * adj.length)] + " " + noun[Math.floor(Math.random() * noun.length)];
    res.send(`<h1>You are ${visitorID}</h1>
    <script>
      setTimeout(function(){
        location.href = '/chooseAvtr.html?id=${encodeURIComponent(visitorID)}';
      }, 5000);
    </script>
  `);
  console.log(req.ip);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
