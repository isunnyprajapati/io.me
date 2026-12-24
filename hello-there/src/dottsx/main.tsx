import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app";
import "../dotcss/mee.css";
import { BrowserRouter } from "react-router";

const me_there = document.querySelector(".--mee") as HTMLElement;
createRoot(me_there).render(
    <StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>,
);
