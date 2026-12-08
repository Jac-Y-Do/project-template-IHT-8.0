import React from 'react'
import ReactDOM from 'react-dom/client'
//import { EventPage } from './pages/EventPage'
import { EventsPage } from './pages/EventsPage'
import { About } from './pages/About'
import { Provider } from './components/ui/provider'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Root } from './components/Root'
// import App from './App'
import { EventProvider } from './context/EventContext'
import { EventPage, loader as postLoader } from './pages/EventPage'
import EventPageSkeleton from './components/EventPageSkeleton'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      {
        path: '/',
        element: <EventsPage />
        // loader: postListLoader,
      },
      {
        path: '/event/:eventId',
        element: <EventPage />,
        loader: postLoader,
        // action: addComment,
        HydrateFallback: EventPageSkeleton
      },
      {
        path: '/about/',
        element: <About />
        // loader: postLoader,
        // action: addComment,
      }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider>
      <EventProvider>
        <RouterProvider router={router} />
      </EventProvider>
    </Provider>
  </React.StrictMode>
)
