require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/config/db');
const DropoffPoint = require('./src/models/DropoffPoint');
const seedDropoffPoints = require('./src/data/seedData');

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  try {
    await connectDB();

    const count = await DropoffPoint.countDocuments();
    if (count === 0) {
      await DropoffPoint.insertMany(seedDropoffPoints);
      console.log('Database seeded with initial drop-off points.');
    }

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
}

bootstrap();
