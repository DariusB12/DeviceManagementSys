# DeviceManagementSys - instructions how to run the project locally

## MongoDB versions used
MongoDB server: `8.2.6`     
Mongosh: `2.8.2`    
MongoDB compass: `1.49.4`

## Make sure that MongoDB server is running
`systemctl status mongod.service`
If the daemon process is inactive, start it:    
`systemctl start mongod.service`    

## Create the DB and populate it
Open mongosh in the `/database` folder of this project      
Type the following commands:    
`use deviceManagementDB`        
`load('create_schema.js')`              
`load('populate.js')`    

## Backend app requirements
App created with JetBrains Rider: ASP .NET, .NET version 8      
Installed packages:      
* MongoDB.Driver v3.7.1

## Using user-secret manager 
Inside the `backend/DeviceManagementBe/DeviceManagementBe` project directory run:   
`dotnet user-secrets init`      
Add the connection string for MongoDB:      
`dotnet user-secrets set "MongoDB_URI" "the_URI_value"`     
