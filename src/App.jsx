import './App.css'
import { AuthProvider } from './context/AuthContext'
import { ProductProvider } from './context/ProductContext'
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

function App() {

  return (
    <>
      <AuthProvider>
        <ProductProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </ProductProvider>
      </AuthProvider>
    </>
  )
}

export default App
