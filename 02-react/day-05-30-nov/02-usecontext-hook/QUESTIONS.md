# useContext Hook — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts and behavior

<details>
<summary>What does useContext do?</summary>

It reads the current value of a context from the closest matching provider above the component.

</details>

<details>
<summary>What does createContext return?</summary>

A context object used to connect a Provider with its consumers.

</details>

<details>
<summary>Why is the Provider needed?</summary>

It supplies the shared value to child components.

</details>

<details>
<summary>Where is the shared theme stored?</summary>

Inside ThemeProvider using useState.

</details>

<details>
<summary>How does ThemePanel change the theme?</summary>

It calls setDark from context. React updates the provider and the panel.

</details>

<details>
<summary>Does useContext automatically replace useState?</summary>

No. useState can hold the value while useContext lets other components read it.

</details>

<details>
<summary>What happens to Header when the name changes?</summary>

Header reads the same context value and displays the new name.

</details>

<details>
<summary>Can context be read outside its provider?</summary>

It will read the context default. Here the default is null, so using it as an object outside the provider would fail.

</details>

<details>
<summary>When might Context be unnecessary?</summary>

When only a direct child needs the value, a prop is often simpler.

</details>

<details>
<summary>What should be avoided in a large provider?</summary>

Putting many unrelated, rapidly changing values in one context can cause unnecessary consumer updates.

</details>

## Example walkthroughs

<details>
<summary>How does 01-theme-context.jsx work?</summary>

ThemeProvider stores dark in state. ThemePanel reads dark and setDark from context.

Source: [01-theme-context.jsx](./examples/01-theme-context.jsx)

</details>

<details>
<summary>How does 02-user-preferences.jsx work?</summary>

Header and ProfileEditor both consume PreferencesContext, so typing updates the heading.

Source: [02-user-preferences.jsx](./examples/02-user-preferences.jsx)

</details>
