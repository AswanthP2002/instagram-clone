import { Outlet } from "react-router-dom";
import Navigation from "../Navigation/Navigation";

export default function Layout(){
    return(
        <div className="flex h-screen">
            <Navigation />
            <div className="overflow-y-auto flex-grow-1">
                <Outlet />
            </div>
        </div>
    )
}