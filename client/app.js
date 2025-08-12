const express = require('express');
const { AllRoutes } = require('./routes/index.route');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(AllRoutes);

app.listen(4000, () => {
  console.log('client running over port 4000');
});
