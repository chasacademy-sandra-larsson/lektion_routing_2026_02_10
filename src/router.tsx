import { createBrowserRouter } from "react-router";
import HomePage from './pages/HomePage.tsx';
import Dashboard from './pages/Dashboard.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
import AppLayout from "./AppLayout.tsx";
import PostItem from "./components/PostItem.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout/>,
    children: [
        {index: true, element: <HomePage/> },
        { path: "dashboard", element: <Dashboard/>},
        { 
            // Dynamisk route som tar emot ett id som parameter. Det id:t användaren klickar på i Dashboard-sidan. Det id:t används sedan i PostItem-komponenten för att hämta information om det specifika inlägget.
            path: "dashboard/:id", 
            element: <PostItem/>
       }, 
    ]
  },
  {
    path: "*",
    element: <NotFoundPage/>

  }
]);

// Första halvan av lektionen...Tre olika routes och vilken komponent de renderar
// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <HomePage/>,
//   },
//   {
//     path: "/dashboard",
//     element: <Dashboard/>
//   },
//   {
//     path: "*",
//     element: <NotFoundPage/>

//   }
// ]);

export default router;