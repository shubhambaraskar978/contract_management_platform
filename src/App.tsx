import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import BlueprintBuilder from "./pages/BlueprintBuilder";
import ContractForm from "./components/blueprint/contract/ContractForm";
import Dashboard from "./pages/Dashboard";
import ContractDetail from "./pages/ContractDetail";
import Navigation from "./components/common/Navigation";
import "./App.css";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app-container">
          <Navigation />
          <main className="main-content">
            <Routes>
              <Route index path="/" element={<Dashboard />} />
              <Route path="/blueprints" element={<BlueprintBuilder />} />
              <Route path="/contracts/create" element={<ContractForm />} />
              <Route path="/contracts/:id" element={<ContractDetail />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;