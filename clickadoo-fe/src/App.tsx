import './App.css'
import HomePage from './pages/HomePage'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MyItems from './pages/MyItems'
import Layout from './components/Layout'

import MyAccount from './pages/MyAccount'
import { KeycloakProvider } from './context/KeycloackContext'
import ErrorBoundary from './context/ErrorBoundary'

function App() {
  return (
    <KeycloakProvider>
      <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <HomePage />
              </Layout>
            }
          />
          <Route path="/my-account" element={<Layout><MyAccount /></Layout>} />
          <Route
            path="/my-items"
            element={
              <Layout>
                <MyItems />
              </Layout>
            }
          />
        </Routes>
        </ErrorBoundary>
      </BrowserRouter>
    </KeycloakProvider>
  )
}

export default App