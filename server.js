/// 1. Be Polite, Greet the User
const express = require('express');
const app = express();
const PORT = 3000;

// Greeting route with username parameter
app.get('/greetings/:username', (req, res) => {
  const username = req.params.username;
  
  // Simple greeting based on the examples
  if (Math.random() > 0.5) {
    res.send(`Hello there, ${username}!`);
  } else {
    res.send(`What a delight it is to see you once more, ${username}.`);
  }
});

// Basic home route
app.get('/', (req, res) => {
  res.send('Welcome to the Greeting App! Try /greetings/YourName');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Try visiting: http://localhost:3000/greetings/Christy');
});

////
/*2. Rolling the Dice
Task: Set up a route to handle URLs following the pattern /roll/<number-parameter>.

Examples: Matches routes like /roll/6 or /roll/20.

Validation: If the parameter is not a number, respond with “You must specify a number.” For instance, /roll/potato should trigger this response.

Functionality: If a valid number is provided, respond with a random whole number between 0 and the given number. For example, a request to /roll/16 might respond with “You rolled a 14.” /
</number-parameter>
*/


// Greeting route with username parameter
app.get('/greetings/:username', (req, res) => {
  const username = req.params.username;
  
  // Simple greeting based on the examples
  if (Math.random() > 0.5) {
    res.send(`Hello there, ${username}!`);
  } else {
    res.send(`What a delight it is to see you once more, ${username}.`);
  }
});

// Dice rolling route
app.get('/roll/:number', (req, res) => {
  const number = req.params.number;
  
  // Check if the parameter is a valid number
  if (isNaN(number)) {
    res.send('You must specify a number.');
  } else {
    // Convert to integer and generate random number between 0 and the given number
    const maxNumber = parseInt(number);
    const rolledNumber = Math.floor(Math.random() * (maxNumber + 1));
    res.send(`You rolled a ${rolledNumber}.`);
  }
});

// Basic home route
app.get('/', (req, res) => {
  res.send('Welcome to the Greeting App! Try /greetings/YourName or /roll/6');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Try visiting: http://localhost:3000/greetings/Christy');
  console.log('Or try rolling dice: http://localhost:3000/roll/6');
});

///
/*
3. I Want THAT One!
Task: Create a route for URLs like /collectibles/<index-parameter>.

Examples: Matches routes such as /collectibles/2 or /collectibles/0.  */

// Collectibles route
app.get('/collectibles/:index', (req, res) => {
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
  
  const index = parseInt(req.params.index);
  
  // Check if index is valid
  if (isNaN(index) || index < 0 || index >= collectibles.length) {
    res.send('This item is not yet in stock. Check back soon!');
  } else {
    const item = collectibles[index];
    res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours!`);
  }
});

//////////
/*  4. Filter Shoes by Query Parameters */

// Filter shoes by query parameters
app.get('/shoes', (req, res) => {
    const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
    ];
    
    let filteredShoes = shoes;
    
    // Filter by type if provided
    if (req.query.type) {
      filteredShoes = filteredShoes.filter(shoe => shoe.type === req.query.type);
    }
    
    // Filter by min price if provided
    if (req.query.minPrice) {
      const minPrice = parseFloat(req.query.minPrice);
      filteredShoes = filteredShoes.filter(shoe => shoe.price >= minPrice);
    }
    
    // Filter by max price if provided
    if (req.query.maxPrice) {
      const maxPrice = parseFloat(req.query.maxPrice);
      filteredShoes = filteredShoes.filter(shoe => shoe.price <= maxPrice);
    }
    
    res.json(filteredShoes);
  });

  ////////////////  

  