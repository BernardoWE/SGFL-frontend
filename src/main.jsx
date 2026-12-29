import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './pages/home/App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GlobalStyles } from './styles/GlobalStyles.js'
import { ThemeProvider } from 'styled-components'
import { standardTheme } from './styles/themes/standard.js'
import { Router } from './routes/index.jsx'
import { ToastContainer } from 'react-toastify'
createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <ThemeProvider theme={standardTheme}>
  //     <BrowserRouter>
  //      <GlobalStyles>
  //       <Router>
        
  //         <App />
  //       </Router>
  //     </GlobalStyles>
  //     </BrowserRouter>
  //   </ThemeProvider>
  // </StrictMode>
  <StrictMode>
  <ThemeProvider theme={standardTheme}>
    <GlobalStyles />
    <BrowserRouter>
      <Router>
        <App />
      </Router>
      
    </BrowserRouter>
    <ToastContainer></ToastContainer>
  </ThemeProvider>
</StrictMode>
)
