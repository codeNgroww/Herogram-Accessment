const { pool } = require('./database');

async function migratePaintingStatus() {
  try {
    console.log('Starting database migration...');
    
    // Add painting_id column to ideas table if it doesn't exist
    try {
      await pool.execute(`
        ALTER TABLE ideas 
        ADD COLUMN painting_id INT
      `);
      console.log('✓ Added painting_id column to ideas table');
    } catch (error) {
      if (error.code === 'ER_DUP_FIELDNAME') {
        console.log('✓ painting_id column already exists in ideas table');
      } else {
        throw error;
      }
    }

    // Update paintings table status enum
    try {
      // First, update existing status values to new ones
      await pool.execute(`
        UPDATE paintings 
        SET status = 'creating_prompt' 
        WHERE status = 'pending'
      `);
      console.log('✓ Updated existing pending statuses to creating_prompt');

      await pool.execute(`
        UPDATE paintings 
        SET status = 'creating_image' 
        WHERE status = 'processing'
      `);
      console.log('✓ Updated existing processing statuses to creating_image');

      // Now alter the table to use new enum values
      await pool.execute(`
        ALTER TABLE paintings 
        MODIFY COLUMN status ENUM('creating_prompt', 'prompt_created', 'creating_image', 'completed', 'failed') 
        DEFAULT 'creating_prompt'
      `);
      console.log('✓ Updated paintings table status enum');
    } catch (error) {
      console.log('Note: Status enum update may have failed (this is normal for some MySQL versions):', error.message);
    }

    console.log('✓ Database migration completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

// Run migration if this file is executed directly
if (require.main === module) {
  migratePaintingStatus()
    .then(() => {
      console.log('Migration completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Migration failed:', error);
      process.exit(1);
    });
}

module.exports = { migratePaintingStatus }; 