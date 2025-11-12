const { MongoClient } = require('mongodb');

const client = new MongoClient('mongodb://localhost:27017');

async function run() {
  try {
    await client.connect();
    console.log(' Connected to MongoDB');

    const db = client.db('unversity'); 
    const students = db.collection('student'); 

    let allStudents = await students.find().toArray();
    console.log('Students before insert:', allStudents);


    const insertManyResult = await students.insertMany([
      { name: 'bakar', age: 20, department: 'Computer Science' },
      { name: 'casha', age: 21, department: 'Economic' },
      { name: 'sacdia', age: 23, department: 'Public Health' }
    ]);
    console.log(' Inserted multiple students:', insertManyResult.insertedIds);

    const updateResult = await students.updateOne(
      { name: 'faarax' },  // filter
      { $set: { age: 21, department: 'Mathematics' } },
            { upsert: true } 
    );
    console.log(' Updated documents count:', updateResult.modifiedCount);

    const deleteResult = await students.deleteOne({ name: 'faaduma' });
    console.log('Deleted documents count:', deleteResult.deletedCount);

    allStudents = await students.find().toArray();
    console.log('📋 Students after operations:', allStudents);

  } catch (err) {
    console.error('MongoDB error:', err);
  } finally {
    await client.close();
    console.log(' Connection closed.');
  }
}

run();
