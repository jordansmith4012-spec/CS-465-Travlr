const fs = require('fs');
const mongoose = require('mongoose');

require('./db');

const Trip = require('./travel');

const trips = JSON.parse(
  fs.readFileSync('./data/trips.json', 'utf8')
);

const seedDB = async () => {
  try {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);

    console.log('Database seeded successfully.');
  } catch (err) {
    console.error('Database seed failed:', err);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

mongoose.connection.once('open', seedDB);