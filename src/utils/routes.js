import BurgersPage from "../pages/BurgersPage";
import DrinksPage from "../pages/DrinksPage";
import CombosPage from "../pages/CombosPage";
import DetailPage from "../pages/DetailPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";

import {
    HOME_PAGE,
    BURGERS_PAGE,
    DRINKS_PAGE,
    COMBOS_PAGE,
    DETAIL_PAGE,
    LOGIN_PAGE,
    REGISTER_PAGE,
} from "./utils";

export const routes = [
    {
        path: HOME_PAGE,
        element: BurgersPage,
    },
    {
        path: BURGERS_PAGE,
        element: BurgersPage,
    },
    {
        path: DRINKS_PAGE,
        element: DrinksPage,
    },
    {
        path: COMBOS_PAGE,
        element: CombosPage,
    },
    {
        path: DETAIL_PAGE,
        element: DetailPage,
    },
    {
        path: LOGIN_PAGE,
        element: LoginPage,
    },
    {
        path: REGISTER_PAGE,
        element: RegisterPage,
    },
];
