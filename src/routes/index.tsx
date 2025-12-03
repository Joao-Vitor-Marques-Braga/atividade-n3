import { createBrowserRouter } from "react-router-dom";
import { MenuPage } from "../features/menu/routes/MenuPage";
import { CheckoutPage } from "../features/checkout/routes/CheckoutPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MenuPage />,
    },
    {
        path: "/checkout",
        element: <CheckoutPage />,
    },
]);
