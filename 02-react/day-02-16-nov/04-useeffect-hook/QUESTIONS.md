# useEffect Hook — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is <code>useEffect</code> for?</summary>

Synchronizing rendered components with external systems, such as network requests, timers or document APIs.

</details>

<details>
<summary>What does the dependency array <code>[count]</code> mean?</summary>

Run the effect after initial render and after renders where count changed.

</details>

<details>
<summary>What does <code>[]</code> usually mean for an effect?</summary>

Run setup after mount and cleanup on unmount; development Strict Mode can deliberately repeat setup/cleanup.

</details>

<details>
<summary>Why use <code>clearInterval</code>?</summary>

To stop the timer when the effect is cleaned up, such as when the component is paused or removed.

</details>

<details>
<summary>Why use a functional setter in a timer?</summary>

It calculates from the latest state without capturing an older count value in a closure.

</details>

## Code and behavior

<details>
<summary>Why does the API example start with a loading state?</summary>

A network request finishes asynchronously; the component needs to show something while waiting.

</details>

<details>
<summary>Why check <code>response.ok</code>?</summary>

`fetch` does not automatically reject for HTTP 404 or 500 responses.

</details>

<details>
<summary>What is <code>AbortController</code> doing?</summary>

It allows the effect cleanup to cancel the pending fetch when the component unmounts.

</details>

<details>
<summary>Why ignore an <code>AbortError</code>?</summary>

An intentional cancellation is not the same as a failed request that should be shown to the user.

</details>

<details>
<summary>Does the API example need an internet connection?</summary>

Yes. It calls the public JSONPlaceholder API; the other two examples work offline.

</details>

<details>
<summary>Walk through <code>01-document-title.jsx</code> from start to finish.</summary>

The component renders the counter. The effect sets the browser title after rendering. Changing count triggers the effect again because count is in the dependency array.

</details>

<details>
<summary>Walk through <code>02-interval-cleanup.jsx</code> from start to finish.</summary>

The effect creates an interval when running is true. Every second the interval increments state. Pause changes running, React cleans up the old interval, then the next effect does not start one.

</details>

<details>
<summary>Walk through <code>03-fetch-user.jsx</code> from start to finish.</summary>

The effect sends an HTTP request after mount. The UI initially shows a loading message. Success stores the returned user; failure displays an error. Cleanup aborts the request if the example unmounts.

</details>
