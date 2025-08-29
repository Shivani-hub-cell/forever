import { render } from 'preact';
import { BrowserRouter } from 'react-router-dom';
import { StrictMode } from 'preact/compat';
import App from './app.jsx';
import './index.css';
import ShopContextProvider from './context/ShopContext.jsx';

render(
  <StrictMode>
    <BrowserRouter>
    <ShopContextProvider>
      <App />
      </ShopContextProvider>
    </BrowserRouter>
  </StrictMode>,
  document.getElementById('app')
);
