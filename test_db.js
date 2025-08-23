const db = require('./models');

async function testConnection() {
  try {
    await db.sequelize.authenticate();
    console.log('✅ Database connection has been established successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
  }
}

async function testAssociations() {
  try {
    // This forces Sequelize to initialize all models and run the associate functions
    await db.sequelize.sync({ force: false }); // Use { force: true } only to DROP and recreate all tables in development!
    console.log('✅ All models were synchronized successfully.');

    // Try to access a model and its associations
    console.log('User model associations:', Object.keys(db.User.associations));
    console.log('Interview model associations:', Object.keys(db.Interview.associations));
    // Add checks for other key models

  } catch (error) {
    console.error('❌ Error synchronizing models or with associations:', error);
  }
}

// Run the tests
(async () => {
  await testConnection();
  await testAssociations();
  process.exit(0); // Exit the script
})();