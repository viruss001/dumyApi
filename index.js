
const express = require('express');
const app = express();


const PORT = 4000;


app.get('/', (req, res) => {
  res.send('Hello World!');
});
  
app.get('/api/calls', (req, res) => {
    console.log('Health check endpoint was called');
    const data =[ {
      tradeName: "ITC",
      entry: 445,
      targets: [479, 499],
      stopLoss: 426,
      time: "9:20 AM",
      date: "12 SEP 2024",
      action: "BUY"
    },
   {
      tradeName: "TCS",
      entry: 465,
      targets: [489, 500],
      stopLoss: 426,
      time: "10:20 AM",
      date: "12 SEP 2024",
      action: "BUY"
    },
  {
      tradeName: "HDFC",
      entry: 480,
      targets: [490, 519],
      stopLoss: 426,
      time: "12:20 AM",
      date: "12 SEP 2024",
      action: "BUY"
    },]
  res.json(data);
}); 
const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

 