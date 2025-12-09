import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";
import "./styles/components.css";
import "./styles/layout.css";
import AppRouter from "./app/router";
import { Provider } from "react-redux";
import { store } from "./app/store";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <AppRouter />
    </Provider>
  </React.StrictMode>
);
