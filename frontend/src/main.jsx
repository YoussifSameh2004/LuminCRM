import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";
import "./styles/components.css";
import "./styles/layout.css";
import AppRouter from "./app/router";
import { Provider } from "react-redux";
import { store } from "./app/store";

import ErrorBoundary from "./components/common/ErrorBoundary";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <ErrorBoundary>
        <AppRouter />
        <ToastContainer position="top-right" autoClose={3000} />
      </ErrorBoundary>
    </Provider>
  </React.StrictMode>
);
