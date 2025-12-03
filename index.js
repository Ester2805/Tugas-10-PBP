import "./polyfills";
import { registerRootComponent } from "expo";
import App from "./App";

// Register main component so native code loads the React app properly
registerRootComponent(App);
