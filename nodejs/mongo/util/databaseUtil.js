const mongo=require('mongodb');
const MongoClient = mongo.MongoClient;
const MONGO_URL='mongodb+srv://root:root@cluster1.iruefvz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1';

let _db;

const mongoConnect=(callback)=>{
  MongoClient.connect(MONGO_URL).then(client=>{
    _db = client.db('airbnb');
    callback();
  }).catch(error=>{
    console.log('Error while connecting!', error);
  });
}

const getDb = () => {
  if (!_db) {
    throw new Error('You must be connected to MongoDB before you can get a DB!');
  }
  return _db;
};

exports.getDb = getDb;
exports.mongoConnect= mongoConnect;