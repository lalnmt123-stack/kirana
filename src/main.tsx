import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { installMockApi } from "./lib/mockApi";

// Install mock API interceptor — falls back to mock data when backend is unreachable
installMockApi();

createRoot(document.getElementById("root")!).render(<App />);
