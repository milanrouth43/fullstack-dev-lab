# Introduction to FastAPI — Questions and Answers

<details>
<summary>What is FastAPI?</summary>

FastAPI is a Python framework for building APIs. It uses Python type hints and provides request validation and automatic documentation.

</details>

<details>
<summary>What does `app = FastAPI()` do?</summary>

It creates the application object. The server uses this object to find the available routes.

</details>

<details>
<summary>What is an endpoint?</summary>

An endpoint is a URL path together with an HTTP method, such as `GET /health`.

</details>

<details>
<summary>Why use `@app.get("/")`?</summary>

It tells FastAPI to call the function below when a GET request arrives at `/`.

</details>

<details>
<summary>Why is the returned dictionary shown as JSON?</summary>

FastAPI converts supported Python values, such as dictionaries, into JSON responses.

</details>

<details>
<summary>What does Uvicorn do?</summary>

Uvicorn is the server that receives HTTP requests and runs the FastAPI application.

</details>

<details>
<summary>How do `/` and `/health` differ?</summary>

They are two separate routes and can return different data.

</details>
