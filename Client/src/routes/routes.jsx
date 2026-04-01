import { createBrowserRouter } from "react-router-dom";
import ChatComponent from "../ChatComponent";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <ChatComponent />,
  },
  {
    path: "*",
    element: <div>404 Not Found</div>,
  },
]);

export default routes;
