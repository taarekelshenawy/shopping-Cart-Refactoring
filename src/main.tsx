
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom';
import Shoppingcontextprovider from './Components/Context/context.tsx';




createRoot(document.getElementById('root')!).render(
  // <StrictMode>
<Shoppingcontextprovider>
    <BrowserRouter>
        <App />
    </BrowserRouter>

</Shoppingcontextprovider>
  

  // </StrictMode>,
)
