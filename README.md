# Weather App

A browser-based weather dashboard for searching cities and checking current conditions, the upcoming hourly forecast, and the next six days. The app starts with Asmara and lets you switch temperatures between Celsius and Fahrenheit.

## Tech stack

- Vanilla JavaScript, HTML, and CSS
- Webpack 5 with HtmlWebpackPlugin, css-loader, and style-loader for bundling
- [Visual Crossing Timeline Weather API](https://www.visualcrossing.com/weather-api/) for current conditions and forecasts
- Local weather icons and fonts in `src/images` and `src/fonts`

## Getting started

Install Node.js and npm, then run:

```sh
npm install
npx webpack
```

Open `dist/index.html` in a browser, or serve the `dist` directory with a local static server. Run `npx webpack --watch` to rebuild when source files change. An internet connection is required to retrieve weather data.

The existing API key is embedded in `src/fetch.js` and is exposed to anyone using the app. It depends on the key's availability and quota; replace it with your own Visual Crossing key if necessary. For a deployed application, use a backend or proxy to protect credentials and restrict access.

## Project structure

- `src/index.html` — page markup
- `src/index.js` — startup and user interactions
- `src/fetch.js` — weather requests and date/time helpers
- `src/DOM.js` — forecast rendering, icons, and temperature conversion
- `src/style.css` — responsive presentation
- `webpack.config.js` — build configuration

Weather data is provided by Visual Crossing. Original project by Amanuel Naizghi. Project is inspired by The Odin Projects (TOP)
