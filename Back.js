 const{ MongoClient } = require("mongodb");

 const URL ="mongodb+srv://georgecpadilla563:MLBgxZPnNSfcGG2Z@cluster0.fc3x5xp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

 ////////////////data insert///


// async function insertData(client) {
//     db =client.db("Home");
//     collection = db.collection("School");
//     MyData = [{Name: "Alif", Age: 20, Class: "10th Grade", School: "ABC High School"},
//                 {Name: "Doe", Age: 25, Class: "11th Grade", School: "XYZ High School"},
//                 {Name: "Jane", Age: 22, Class: "12th Grade", School: "LMN High School"},
//                 {Name: "John", Age: 23, Class: "10th Grade", School: "PQR High School"},
//                 {Name: "Alice", Age: 21, Class: "11th Grade", School: "STU High School"},
//     ];
//     try{
//         await collection.insertMany(MyData);
//         console.log("✅Data inserted successfully");
//     }catch(err) {
//         console.error("❌Error inserting data:", err);
//     }
    
// }

// async function ConnectDB() {

// const client = new MongoClient(URL);
//     try{
//         await client.connect();
//         console.log("✅ Connection successful");
//         await insertData(client); // Call the insert function
//         await client.close();
//     }catch(err) {
//         console.error("❌ Connection failed:", err);
//     }
// }

// ConnectDB()

 ////////////////data insert End///



 //deleteOneItem and many//


// async function deleteItem(client){
//     const db =client.db("Home");
//     const collection = db.collection("School");
//     try{
//         const result= await collection.deleteOne({ Name: "Alice" });
//         if(result.deletedCount ===1){
//             console.log("✅Item deleted successfully");
//         }else{
//             console.log("Item not found");
//         }
//     }catch(err) {
//         console.error("❌Error deleting item:", err);
//     }
// };

// async function ConnectDB() {
//     const client = new MongoClient(URL);
//     try{
//         await client.connect();
//         console.log("✅ Connection successful");
//         await deleteItem(client);
//     }catch(err) {
//         console.error("❌ Connection failed:", err);
//     }
// }

// ConnectDB();

  //deleteOneItem and many End//

//delete collection///


// async function deleteCollection(client) {
//     const db = client.db("Home");
//     const collection =db.collection("School");
// try{
//     await collection.drop();
//     console.log("School collection deleted successfully")
// }catch(err){
// if(err.codeName === ("NameSpaceNotFound")){
// console.log("collection dose not exsist")
// }else{
// console.error("Error deleting collection:",err)
// }
// }}


// async function ConnectDB() {
//     const client = new MongoClient(URL);
// try{
//     await client.connect();
//     console.log("✅ Connection successful");
//     await deleteCollection(client);
//     await client.close()

// }catch(err){
// console.log("❌ Connection failed:",err)
// }

// }

// ConnectDB();


//delete collection End///


///find Name All data//

// async function findAlifdata(client) {
//     const db = client.db("Home");
//     const collection = db.collection("School");
//     try{
//         const results = await collection.find({ Name: "Alif" }).toArray();
//         if(results.length > 0){
//             console.log("Found rows for Name: Alif");
//             console.log(results);
//         }else{
//              console.log("No rows found for Name: Alif");
//         }
 
//     }catch(err){
//         console.error("Error finding rows:", err)
//     }
// }


// async function ConnectDB() {
//     const client = new MongoClient(URL);
//     try{
//         await client.connect();
//         console.log("✅ Connection successful");
//         await findAlifdata(client)
//         await client.close();
//     }catch(err){
//         console.error("❌ Connection failed:", err)
//     }
// }

// ConnectDB()

///find Mame All data end//


///find data///

// async function findAlifRow(client) {
//     const db = client.db("Home");
//     const collection = db.collection("School");
//     try {
//         const result = await collection.findOne({ Name: "Alif" });
//         if (result) {
//             console.log("Found row for Name: Alif");
//             console.log(result);
//         } else {
//             console.log("No row found for Name: Alif");
//         }
//     } catch (err) {
//         console.error("Error finding row:", err);
//     }
// }



// async function ConnectDB() {
//     const client = new MongoClient(URL);
//     try {
//         await client.connect();
//         console.log("✅ Connection successful");
//         await findAlifRow(client); // Find one row with Name: "Alif"
//         await client.close();
//     } catch (err) {
//         console.error("❌ Connection failed:", err);
//     }
// }

// ConnectDB();

///find data End///


///full colum find///

// async function findAllName(client) {
//     const db = client.db("Home");
//     const collection = db.collection("School");

// try{
//     const results = await collection.find({}, { projection: {Name: 1, _id: 0 }}).toArray();
//     if(results.length > 0){
//         console.log("No rows found in School collection")
//         console.log(results);
//     }else{
//         console.log("No rows found in School collection");
//     }
// }catch(err){
// console.log("Error finding Name column rows:", err)
// }}

// async function ConnectDB() {
//     const client = new MongoClient(URL);
//     try{
//         await client.connect();
//         console.log("✅ Connection successful");
//         await findAllName(client);
//         await client.close();
//     }catch(err){
//         console.log("❌ Connection failed:", err)
//     }
// }
// ConnectDB();

/////full colum find End///////


// async function findAllAges(client) {
//     const db = client.db("Home");
//     const collection = db.collection("School");
//     try {
//         // Find all documents and project only the Age field
//         const results = await collection.find({}, { projection: { Age: 1, _id: 0 } }).toArray();
//         if (results.length > 0) {
//             console.log("All Age column values:");
//             console.log(results);
//         } else {
//             console.log("No rows found in School collection");
//         }
//     } catch (err) {
//         console.error("Error finding Age column rows:", err);
//     }
// }

// async function ConnectDB() {
//     const client = new MongoClient(URL);
//     try {
//         await client.connect();
//         console.log("✅ Connection successful");
//         await findAllAges(client); // Find all Age column rows
//         await client.close();
//     } catch (err) {
//         console.error("❌ Connection failed:", err);
//     }
// }

// ConnectDB();

//////find number big to small///////

// async function largetoSmall(client) {
//     const db = client.db("Home");
//     const collection = db.collection("School");
// try{
// const results = await collection.find({},{ projection: {Age: 1, _id: 0}}).sort({Age: -1}).toArray();
// if(results.length > 0){
//     console.log("All Age column values (sorted from big to small):")
//     console.log(results);
// }else{
//     console.log("No rows found in School collection");
// }
// }catch(err){
//      console.error("Error finding Age column rows:", err);
// }
//     }


// async function ConnectDB() {
//     const client = new MongoClient(URL);
// try{
//     await client.connect();
//     console.log("✅ Connection successful");
//     await largetoSmall(client);
//     await client.close();
// }catch(err){
// console.error("❌ Connection failed:", err);
// }
    
// }


// ConnectDB()
//////find number big to small  End ///////


//////find number small to large ///////


// async function smalltoLarge(client) {
//     const db = client.db("Home");
//     const collection = db.collection("School");

// const results = await collection.find({},{ projection:{Age: 1, _id: 0}}).sort({Age: 1}).toArray();
// try{

//     if(results.length > 0){
//         console.log("All Age column values (sorted from small to big):");
//             console.log(results);
//     }else {
//             console.log("No rows found in School collection");
//         }
// }catch (err) {
//         console.error("Error finding Age column rows:", err);
//     }

// }


// async function ConnectDB(){
//     const client = new MongoClient(URL);
//     try{
//       await client.connect();
//       console.log("✅ Connection successful");
//       await smalltoLarge(client);
//       await client.close();

//     } catch (err) {
//         console.error("❌ Connection failed:", err);
//     }
// };

// ConnectDB()


//////find number small to large end ///////



////// update one  ///////

// async function updateAge(client) {
//     const db = client.db("Home");
//     const collection = db.collection("School");

// try{
//     const results = await collection.updateOne(
//         {Name: "Alif"},
//         {$set: { Age: 24 }}
//     )
// if(results.modifiedCount === 1){
//  console.log("Alif's age updated successfully");
// } else {
//             console.log("No document updated (Alif not found)");
//         }
// }catch (err) {
//         console.error("Error updating document:", err);
//     }
// }

// async function ConnectDB() {
//     const client = new MongoClient(URL)
//     try{
//         await client.connect();
//        console.log("✅ Connection successful");
//        await updateAge(client);
//        await client.close();
//     }catch (err) {
//         console.error("❌ Connection failed:", err);
//     }
// }
// ConnectDB()

////// update one End ///////


////// update many ///////

// async function AlifallRowsupdate(client) {
//   const db = client.db("Home");
//   const collection = db.collection("School");
// try{
//   const results = await collection.updateMany(
//     { Name: "Alif" }, // Filter
//     { $set: { Age: 29, Class: "33th Grade", School: "ABB High School" } } // Fields to update
//   );
//   if(results.modifiedCount > 0){
//     console.log(`updated $(results.modifiedCount) Alif row(s) successfully`)
//   }else{
//     console.log("No Alif rows updated (not found)");
//   }
// }catch (err) {
//         console.error("Error updating documents:", err);
//     }
  
// }



// async function ConnectDB() {
//     const client = new MongoClient(URL);
//     try {
//         await client.connect();
//         console.log("✅ Connection successful");
//         await AlifallRowsupdate(client); // Update all Alif rows
//         await client.close();
//     } catch (err) {
//         console.error("❌ Connection failed:", err);
//     }
// }

// ConnectDB();

////// update many End ///////


////// update many ///////


async function updateAllAges(client) {
    const db = client.db("Home");
    const collection = db.collection("School");
    try {
        // Update Age for all documents in the collection
        const result = await collection.updateMany(
            {}, // No filter: update all documents
            { $set: { Age: 99 } } // Set Age to 99 for all
        );
        if (result.modifiedCount > 0) {
            console.log(`Updated Age for ${result.modifiedCount} row(s) successfully`);
        } else {
            console.log("No rows updated");
        }
    } catch (err) {
        console.error("Error updating Age column:", err);
    }
}


async function ConnectDB() {
  const client = new MongoClient(URL);
try{
  await client.connect();
  console.log("✅ Connection successful");
  await updateAllAges(client);
  await client.close();
}catch (err) {
        console.error("❌ Connection failed:", err);
    }
}

ConnectDB()
////// update many End ///////