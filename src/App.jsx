import { BrowserRouter, Routes, Route } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import Dashboard from "./pages/Dashboard"
import Transactions from "./pages/Transactions"
import AddTransaction from "./pages/AddTransaction"
import Settings from "./pages/Settings"

function App() {
  return (
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
              <Route
                  path="/transactions"
                  element={<Transactions />}
              />
              <Route
                  path="/add"
                  element={<AddTransaction />}
              />
              <Route
                  path="/settings"
                  element={<Settings />}
              />
          </Routes>
        </MainLayout>
      </BrowserRouter>
  )
}

export default App