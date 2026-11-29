/**
 * React Router Basics | Home and About Routes
 *
 * Goal: Navigate between two basic pages.
 *
 * How it works:
 * 1. BrowserRouter watches the URL.
 * 2. Link changes the URL without a document reload.
 * 3. Routes displays Home or About based on the path.
 *
 * Try it: Click both navigation links and compare the URL to the component displayed.
 */

import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

function Home() {
  return <h1>Home page</h1>;
}

function About() {
  return <h1>About page</h1>;
}

export default function BasicRoutes() {
  return (
    <BrowserRouter>
      <section>
        <nav><Link to="/">Home</Link> | <Link to="/about">About</Link></nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </section>
    </BrowserRouter>
  );
}
