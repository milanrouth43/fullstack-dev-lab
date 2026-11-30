# React

React concepts and runnable examples organized by date. Each topic includes source code, a short explanation, and questions with answers.

## Topics

| Day | Topics |
| --- | --- |
| [Day 1 — 13 November](./day-01-13-nov/README.md) | React fundamentals, components, JSX, props, state, events, lifecycle |
| [Day 2 — 16 November](./day-02-16-nov/README.md) | Functional components, hooks, conditional rendering, lists and keys |
| [Day 3 — 18 November](./day-03-18-nov/README.md) | Component communication, forms, routing, project structure |
| [Day 4 — 25 November](./day-04-25-nov/README.md) | APIs, Fetch, Axios, loading states, CRUD, service layer |
| [Day 5 — 30 November](./day-05-30-nov/README.md) | Context API, useContext, useReducer, performance optimization, custom hooks, error boundaries |

## Run locally

**Requirements:** Node.js 20.19+ and npm.

1. Open a terminal from the repository root.
2. Install the dependencies and start the development server:

```bash
cd 02-react
npm install
npm run dev
```

3. Open the local URL shown in the terminal (usually `http://localhost:5173/`).

Run `npm install` once when setting up the project. For later sessions, run `npm run dev` from `02-react`. Stop the server with `Ctrl + C`.

## Choose an example

Open [`src/App.jsx`](./src/App.jsx) and change the `selectedExample` value to any ID listed below.

```jsx
// Example: useState counter
const selectedExample = "day-02-16-nov/03-usestate-hook/01-basic-counter";
```

Save the file. Vite updates the browser automatically. Only **one example** is displayed at a time.

`src/examples.js` finds the JSX examples from the dated topic folders automatically; there is no need to add imports when switching examples.

## Example IDs

Copy a complete ID into `selectedExample` in `src/App.jsx`. Use the topic links to view explanations and source examples.

### [Day 1 — 13 November](./day-01-13-nov/README.md)

| Topic | Example IDs |
| --- | --- |
| [React Fundamentals](./day-01-13-nov/01-react-fundamentals/README.md) | `day-01-13-nov/01-react-fundamentals/01-hello-react` <br> `day-01-13-nov/01-react-fundamentals/02-dynamic-greeting` |
| [Components](./day-01-13-nov/02-components/README.md) | `day-01-13-nov/02-components/01-simple-components` <br> `day-01-13-nov/02-components/02-reusable-card` |
| [JSX](./day-01-13-nov/03-jsx/README.md) | `day-01-13-nov/03-jsx/01-expressions` <br> `day-01-13-nov/03-jsx/02-attributes` |
| [Props](./day-01-13-nov/04-props/README.md) | `day-01-13-nov/04-props/01-basic-props` <br> `day-01-13-nov/04-props/02-default-props` <br> `day-01-13-nov/04-props/03-children-prop` |
| [State](./day-01-13-nov/05-state/README.md) | `day-01-13-nov/05-state/01-like-button` <br> `day-01-13-nov/05-state/02-score-tracker` |
| [Event Handling](./day-01-13-nov/06-event-handling/README.md) | `day-01-13-nov/06-event-handling/01-button-click` <br> `day-01-13-nov/06-event-handling/02-event-object` |
| [Component Lifecycle](./day-01-13-nov/07-component-lifecycle/README.md) | `day-01-13-nov/07-component-lifecycle/01-mount-unmount` <br> `day-01-13-nov/07-component-lifecycle/02-live-clock` |

### [Day 2 — 16 November](./day-02-16-nov/README.md)

| Topic | Example IDs |
| --- | --- |
| [Functional Components](./day-02-16-nov/01-functional-components/README.md) | `day-02-16-nov/01-functional-components/01-greeting-function` <br> `day-02-16-nov/01-functional-components/02-profile-function` |
| [React Hooks Introduction](./day-02-16-nov/02-react-hooks-introduction/README.md) | `day-02-16-nov/02-react-hooks-introduction/01-state-hook` <br> `day-02-16-nov/02-react-hooks-introduction/02-custom-hook` |
| [useState Hook](./day-02-16-nov/03-usestate-hook/README.md) | `day-02-16-nov/03-usestate-hook/01-basic-counter` <br> `day-02-16-nov/03-usestate-hook/02-toggle-button` <br> `day-02-16-nov/03-usestate-hook/03-input-handling` <br> `day-02-16-nov/03-usestate-hook/04-multiple-state` |
| [useEffect Hook](./day-02-16-nov/04-useeffect-hook/README.md) | `day-02-16-nov/04-useeffect-hook/01-document-title` <br> `day-02-16-nov/04-useeffect-hook/02-interval-cleanup` <br> `day-02-16-nov/04-useeffect-hook/03-fetch-user` |
| [Conditional Rendering](./day-02-16-nov/05-conditional-rendering/README.md) | `day-02-16-nov/05-conditional-rendering/01-login-logout` <br> `day-02-16-nov/05-conditional-rendering/02-show-hide` <br> `day-02-16-nov/05-conditional-rendering/03-empty-state` |
| [Lists and Keys](./day-02-16-nov/06-lists-and-keys/README.md) | `day-02-16-nov/06-lists-and-keys/01-render-names` <br> `day-02-16-nov/06-lists-and-keys/02-product-cards` <br> `day-02-16-nov/06-lists-and-keys/03-filtered-list` |

### [Day 3 — 18 November](./day-03-18-nov/README.md)

| Topic | Example IDs |
| --- | --- |
| [Parent and Child Components](./day-03-18-nov/01-parent-child-components/README.md) | `day-03-18-nov/01-parent-child-components/01-employee-card` <br> `day-03-18-nov/01-parent-child-components/02-child-content` |
| [Component Event Handling](./day-03-18-nov/02-component-event-handling/README.md) | `day-03-18-nov/02-component-event-handling/01-child-button` <br> `day-03-18-nov/02-component-event-handling/02-add-delete` |
| [Lifting State Up](./day-03-18-nov/03-lifting-state-up/README.md) | `day-03-18-nov/03-lifting-state-up/01-shared-text` <br> `day-03-18-nov/03-lifting-state-up/02-employee-search` |
| [Forms](./day-03-18-nov/04-forms-in-react/README.md) | `day-03-18-nov/04-forms-in-react/01-name-form` <br> `day-03-18-nov/04-forms-in-react/02-registration-form` <br> `day-03-18-nov/04-forms-in-react/03-select-checkbox` |
| [React Router Basics](./day-03-18-nov/05-react-router-basics/README.md) | `day-03-18-nov/05-react-router-basics/01-basic-routes` <br> `day-03-18-nov/05-react-router-basics/02-route-parameters` |
| [Project Structure](./day-03-18-nov/06-project-structure/README.md) | `day-03-18-nov/06-project-structure/01-one-file-example` <br> `day-03-18-nov/06-project-structure/02-imported-data` |

### [Day 4 — 25 November](./day-04-25-nov/README.md)

| Topic | Example IDs |
| --- | --- |
| [API Introduction](./day-04-25-nov/01-api-introduction/README.md) | `day-04-25-nov/01-api-introduction/01-http-methods` <br> `day-04-25-nov/01-api-introduction/02-json-data` |
| [Fetch API](./day-04-25-nov/02-fetch-api/README.md) | `day-04-25-nov/02-fetch-api/01-fetch-users` <br> `day-04-25-nov/02-fetch-api/02-fetch-post` |
| [Axios](./day-04-25-nov/03-axios/README.md) | `day-04-25-nov/03-axios/01-axios-get` <br> `day-04-25-nov/03-axios/02-axios-post` |
| [Loading and Error States](./day-04-25-nov/04-loading-error-states/README.md) | `day-04-25-nov/04-loading-error-states/01-loading-state` <br> `day-04-25-nov/04-loading-error-states/02-fetch-error` |
| [CRUD Operations](./day-04-25-nov/05-crud-operations/README.md) | `day-04-25-nov/05-crud-operations/01-add-delete` <br> `day-04-25-nov/05-crud-operations/02-edit-record` |
| [Service Layer](./day-04-25-nov/06-service-layer/README.md) | `day-04-25-nov/06-service-layer/01-service-get` <br> `day-04-25-nov/06-service-layer/02-service-post` |

### [Day 5 — 30 November](./day-05-30-nov/README.md)

| Topic | Example IDs |
| --- | --- |
| [React State Management](./day-05-30-nov/01-react-state-management/README.md) | `day-05-30-nov/01-react-state-management/01-local-state` <br> `day-05-30-nov/01-react-state-management/02-employee-context` |
| [useContext Hook](./day-05-30-nov/02-usecontext-hook/README.md) | `day-05-30-nov/02-usecontext-hook/01-theme-context` <br> `day-05-30-nov/02-usecontext-hook/02-user-preferences` |
| [useReducer Hook](./day-05-30-nov/03-usereducer-hook/README.md) | `day-05-30-nov/03-usereducer-hook/01-counter-reducer` <br> `day-05-30-nov/03-usereducer-hook/02-employee-reducer` |
| [Performance Optimization](./day-05-30-nov/04-performance-optimization/README.md) | `day-05-30-nov/04-performance-optimization/01-react-memo` <br> `day-05-30-nov/04-performance-optimization/02-usememo` <br> `day-05-30-nov/04-performance-optimization/03-usecallback` |
| [Custom Hooks](./day-05-30-nov/05-custom-hooks/README.md) | `day-05-30-nov/05-custom-hooks/01-use-fetch` <br> `day-05-30-nov/05-custom-hooks/02-use-local-storage` |
| [Error Boundaries and Best Practices](./day-05-30-nov/06-error-boundaries-best-practices/README.md) | `day-05-30-nov/06-error-boundaries-best-practices/01-error-handling` <br> `day-05-30-nov/06-error-boundaries-best-practices/02-error-boundary` <br> `day-05-30-nov/06-error-boundaries-best-practices/03-reusable-component` |

## Build

```bash
npm run build
```

Run this command from `02-react` to check that the project builds successfully.

**Note:** Examples using [JSONPlaceholder](https://jsonplaceholder.typicode.com/) require an internet connection. Write requests to this sample API are simulated. The `useLocalStorage` example stores its value in the browser.
