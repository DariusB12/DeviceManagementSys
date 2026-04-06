using MongoDB.Bson;
using MongoDB.Bson.IO;
using MongoDB.Driver;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

//CONNECTING TO DB
var connectionString = builder.Configuration["MONGODB:URI"];

//Verify the connection string is present
if (string.IsNullOrEmpty(connectionString)) 
{
    Console.WriteLine("MONGODB:URI is missing from appsettings.Development.json!");
    Environment.Exit(0);
}


var url = new MongoUrl(connectionString);
var client = new MongoClient(url);
var database = client.GetDatabase(url.DatabaseName);

//TESTING IF I CAN READ DATA FROM THE DB
Console.WriteLine("Reading some data from db");
var collection = database.GetCollection<BsonDocument>("devices");

var filter = Builders<BsonDocument>.Filter.Eq("CurrentLocation", "Cluj");
var document = collection.Find(filter).First();

Console.WriteLine(document.ToJson(new JsonWriterSettings { Indent = true }));


var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

var summaries = new[]
{
    "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
};

app.MapGet("/weatherforecast", () =>
    {
        var forecast = Enumerable.Range(1, 5).Select(index =>
                new WeatherForecast
                (
                    DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                    Random.Shared.Next(-20, 55),
                    summaries[Random.Shared.Next(summaries.Length)]
                ))
            .ToArray();
        return forecast;
    })
    .WithName("GetWeatherForecast")
    .WithOpenApi();

app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}