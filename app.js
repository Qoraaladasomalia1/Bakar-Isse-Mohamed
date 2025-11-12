const { MongoClient } = require('mongodb');

const client = new MongoClient('mongodb://localhost:27017');

async function run() {
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db('unversity');   // database-ka sax
    const students = db.collection('student'); // collection-ka sax

    // 1️⃣ Tus dhammaan students ka hor inta aan wax lagu darin
    let allStudents = await students.find().toArray();
    console.log('📋 Students before insert:', allStudents);

    // 2️⃣ Insert many documents
    const insertManyResult = await students.insertMany([
      { name: 'bakar', age: 20, department: 'Computer Science' },
      { name: 'casha', age: 21, department: 'Economic' },
      { name: 'sacdia', age: 23, department: 'Public Health' }
    ]);
    console.log('✅ Inserted multiple students:', insertManyResult.insertedIds);

    // 3️⃣ Update one document (haddii uusan jirin, abuuro)
    const updateResult = await students.updateOne(
      { name: 'faarax' },  // filter
      { $set: { age: 21, department: 'Mathematics' } }, // update
      { upsert: true } // abuuro haddii uusan jirin
    );
    console.log('🔄 Updated documents count:', updateResult.modifiedCount);

    // 4️⃣ Delete one document
    const deleteResult = await students.deleteOne({ name: 'faaduma' });
    console.log('❌ Deleted documents count:', deleteResult.deletedCount);

    // 5️⃣ Tus dhammaan students ka dib insert/update/delete
    allStudents = await students.find().toArray();
    console.log('📋 Students after operations:', allStudents);

  } catch (err) {
    console.error('MongoDB error:', err);
  } finally {
    await client.close();
    console.log('🔒 Connection closed.');
  }
}

run();
