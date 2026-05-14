# Changes summary

This document describes files touched for the class-based profile demo and how the app behaves.

## Files modified

### `src/App.js`

- **Before:** Default Create React App functional component with the spinning logo and “Learn React” link.
- **After:** A `React.Component` subclass that:
  - Holds **state** with:
    - `person`: `{ fullName, bio, imgSrc, profession }` (avatar uses the bundled `logo.svg` as `imgSrc`).
    - `shows`: boolean controlling whether the profile block is rendered.
    - `secondsSinceMount`: integer incremented on a timer (see lifecycle).
  - **`componentDidMount`:** Starts `setInterval` (1000 ms) to increment `secondsSinceMount` each second so the UI shows elapsed time since this instance mounted.
  - **`componentWillUnmount`:** Calls `clearInterval` so the timer does not leak after the component is removed (e.g. route change or test teardown).
  - **Toggle button:** Flips `shows`; when `true`, the profile (image, name, profession, bio) is shown; when `false`, it is hidden.

### `src/App.css`

- Layout tweaks on `.App-header` (`gap`, `padding`) for spacing between timer, button, and optional profile.
- New styles: `.mount-timer`, `.toggle-profile-btn`, `.profile-card`, `.profile-image`, and text styles for profession and bio.

### `src/App.test.js`

- **Before:** Asserted the old “Learn React” link.
- **After:** Asserts the mount timer label is present, uses `fireEvent.click` (compatible with `@testing-library/user-event` v13 in this project) on “Show profile” / “Hide profile”, and checks the heading and profession appear only when visible.

## Files created

- **`readme-changes.md`** (this file): overview of edits and runtime behavior.

## How the code works / performs

1. **Class state:** All UI-driven data lives on `this.state`; updates use `this.setState`, which triggers a re-render when the timer ticks or the user toggles the profile.
2. **Timer:** One interval per mounted `App`. Each tick schedules a state update; React batches updates in React 18+ where applicable. The interval is cleared on unmount so work stops and no `setState` runs on an unmounted component.
3. **Conditional UI:** `{shows && (...)}` only mounts the profile subtree when the user wants it, which matches the requirement to show the person only when `shows` is true.
4. **Performance:** A 1-second interval is lightweight for this demo; for sub-second precision you could use a smaller interval or derive elapsed time from `Date.now()` minus a `mountTime` captured in `componentDidMount` instead of counting ticks.
