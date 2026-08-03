import { createContext, useContext, useState } from "react";

const DashboardContext = createContext();

export function DashboardProvider({ children }) {

    const [currentPage, setCurrentPage] = useState("dashboard");

    return (

        <DashboardContext.Provider
            value={{
                currentPage,
                setCurrentPage
            }}
        >
            {children}
        </DashboardContext.Provider>

    );

}

export function useDashboard(){

    return useContext(DashboardContext);

}