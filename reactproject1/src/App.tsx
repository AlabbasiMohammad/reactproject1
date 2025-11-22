import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import Layout from './Pages/_layout'

function App() {
    useEffect(() => {
    }, []);
    //const [count, setCount] = useState(0)


    return (
                  
        //<Toaster />
          <Router>
            <Routes>
              <Route path="/" element={<Layout title="Home"/>}>
                {/*<Route index element={<HomePage />} />*/}
                {/*<Route path="watchlist" element={<WatchlistPage />} />*/}
                {/*<Route path="stock/:id" element={<StockDetailsPage />} />*/}
                {/*<Route path="stock/:id/alert" element={<SetAlertPage />} />*/}
                {/*<Route path="*" element={<NotFoundPage />} />*/}
              </Route>
            </Routes>
          </Router>
    );
}

export default App