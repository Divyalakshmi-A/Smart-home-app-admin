const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();

const NODE_ENV = process.env.NODE_ENV || "DEV";

app.use(cors());
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, '../Smart-Home-Admin-Web-App/dist')));

if(['DIT'].includes(NODE_ENV)){
  app.get('*', (req, res)=> {
    res.sendFile(path.join(__dirname, '../Smart-Home-Admin-Web-App/dist', 'index.html'));
  })
}

app.listen(process.env.PORT, () => {
  console.log('Serving on port ' + process.env.PORT);
})