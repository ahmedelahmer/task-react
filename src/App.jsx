

import Home from './Home';
import About from './About';
import Navbar from './Navbar';
import Footer from './Footer';
import Services from './Services';
import Head from './Head'


import { RouterProvider ,createBrowserRouter } from 'react-router-dom';









const router = createBrowserRouter([
  { path: 'home', element: <Home /> },
  { path: 'about', element: <About /> },
  { path: 'services', element: <Services /> },
  { path: '/', element: <Head /> }


])


export default function App() {
  return (<>

    <Navbar />
    <RouterProvider  router={router}/>
    
    <Footer />




  </>);
}


//  <About />
//     <Home />
//     <Services />

