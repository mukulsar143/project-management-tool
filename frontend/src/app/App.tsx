import { BrowserRouter } from "react-router-dom";

import { AppRoutes } from "./routes";
import { AppProviders } from "./providers";

export function App() {
  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </BrowserRouter>
  );
}
