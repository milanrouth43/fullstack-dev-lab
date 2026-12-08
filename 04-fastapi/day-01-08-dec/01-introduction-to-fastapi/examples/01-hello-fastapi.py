from fastapi import FastAPI

# Create the FastAPI application.
app = FastAPI(title="Hello FastAPI")


# GET requests to / return a JSON response.
@app.get("/")
def home():
    return {"message": "Hello, FastAPI!"}


# This is another endpoint in the same application.
@app.get("/greeting")
def greeting():
    return {"message": "Welcome to the API"}
