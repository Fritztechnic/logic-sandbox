import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource-variable/atkinson-hyperlegible-mono";
import "./theme";
import { boot } from "./app";

boot();

// Canvas-Schrift erst nach dem Laden stimmig: erneut zeichnen lassen.
document.fonts.ready.then(() => window.dispatchEvent(new Event("resize")));
