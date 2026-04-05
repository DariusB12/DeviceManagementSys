
db = connect( 'mongodb://localhost/deviceManagementDB' );

db.getCollectionNames().forEach(
  function(collection_name) {
    db[collection_name].drop()
  }
);

db.createCollection("users")
db.createCollection("devices")
