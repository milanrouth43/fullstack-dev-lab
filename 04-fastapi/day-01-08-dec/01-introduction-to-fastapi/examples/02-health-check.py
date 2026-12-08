from fastapi import FastAPI

app = FastAPI(title="Health Check Example")


# The root endpoint confirms that the application is running.
@app.get("/")
def home():
    return {"message": "API is running"}


# A health endpoint often returns a simple status.
@app.get("/health")
def health():
    return {"status": "ok"}
