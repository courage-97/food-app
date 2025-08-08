import StarsComponent from './Stars';
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import HomePage from './Home';
import ErrorPage from './Error';
import LandingPage from './Landing';
import CheckoutPage from './Checkout';
import OrderSuccessPage from './OrderSuccessPage';


function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <HomePage />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/home',
          element: <LandingPage />,
          errorElement: <ErrorPage />,
        },
        {
          path: '/Stars',
          element: <StarsComponent />,
          errorElement: <ErrorPage />,
        },
        {
          path: '/checkout',
          element: <CheckoutPage />,
          errorElement: <ErrorPage />,
        },
        {
          path:"/success",
          element:<OrderSuccessPage />,
          errorElement: <ErrorPage />,
        }
      ]
    }
    
  ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}


export default App;

