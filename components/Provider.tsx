"use client";
import React, { createContext, useState, useEffect, useRef } from "react";
import { AppContextType, DashboardMenuType, PageDataType, PaginationType } from "@/lib/types"
import { usePathname } from "next/navigation"
import { dashboardMenu } from "@/lib/constants";
import { getPreviousDay } from "@/lib/helpers";
import dayjs from "dayjs";
// import jwt from "jsonwebtoken"


export const AppContext = createContext<AppContextType | undefined>(undefined)

const AppProvider = ({ children }: { children: React.ReactNode }) => {
    const pathName = usePathname()
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [userInfo, setUserInfo] = useState<any>([])
    const [activeTab, setActiveTab] = useState<PageDataType>(2)
    const [activePage, setActivePage] = useState<PageDataType>(0)
    const [activeSubMenu, setActiveSubMenu] = useState<{ page: string, desc: string }>({ page: "page", desc: "desc" })
    const [dashboardMenuItems, setDashboardMenuItems] = useState<DashboardMenuType[]>(dashboardMenu)
    const [isMobileMenu, setIsMobileMenu] = useState<boolean>(false)
    const [dialogue, setDialogue] = useState<{ text: string, result: boolean, path: string, action: any }>({ text: "", result: false, path: "", action: "" })
    const sideBarRef: React.RefObject<HTMLDivElement | null> = useRef(null)
    const menuButtonRef: React.RefObject<HTMLButtonElement | null> = useRef(null)
    const [activePath, setActivePath] = useState<string>("/")
    const [isAuthed, setAuthed] = useState<boolean>(false)
    const [paginationData, setPaginationData] = useState<PaginationType>({ lastPage: 1, currentPage: 1, perPage: 100 })
    const [pageLoading, setPageLoading] = useState<boolean>(false)
    const [week, setWeek] = useState<{ current: string, days: string[] }>({ current: "Last 7 days", days: [] })
    const [dateRange, setDateRange] = useState({ from: dayjs().subtract(1, 'day'), to: dayjs() })
    const [isDateSearchable, setIsDateSearchable] = useState<boolean>(true)
    const [hasTabs, setHasTabs] = useState<boolean>(true)

    // useEffect(() => {
    //     setDialogue({...dialogue, text: "", result: false, path: "" })
    //     setActivePath(pathName)
    //     dashboardMenu.map((item, index) => {
    //         if (item.link == pathName) {
    //             setActiveTab(index)
    //             return true
    //         }
    //     })
    // }, [pathName])


    const contextValue: AppContextType = {
        userInfo,
        activeTab,
        activePage,
        dashboardMenuItems,
        handleActiveDashboardTab,
        sideBarRef,
        isMobileMenu,
        openSideBar,
        closeSideBar,
        menuButtonRef,
        handleSideBar,
        activeSubMenu,
        handleActiveSubMenu,
        dialogue,
        handleDialogue,
        isAuthed,
        handleAuth,
        paginationData,
        pageLoading,
        handlePageLoading,
        week,
        dateRange,
        handleActiveRoute,
        isDateSearchable,
        setIsDateSearchable,
        handleDateSearchable,
        handleHasTabs,
        hasTabs
    }

    function handlePagination(direction: string) {
    }

    function handlePageLoading(state: boolean) {
        setPageLoading(state)
    }

    function handleDialogue(text: string, result: boolean, path: string, action?: any) {
        if (action) {
            setDialogue({ text: text, result: result, path: path, action: action })
        }
        setDialogue({ ...dialogue, text: text, result: result, path: path })
    }

    function handleAuth(auth: boolean) {
        setAuthed(auth)
    }

    function handleActiveRoute(tab: number, page: number) {
        setActiveTab(() => tab)
        setActivePage(() => page)
    }


    function openSideBar() { setIsMobileMenu(true) }
    function closeSideBar() { setIsMobileMenu(false) }

    function handleResize() {
        setIsMobileMenu(false)
    }

    function checkMobileDevice() {
        const userAgent = navigator.userAgent || navigator.vendor;
        return /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase());
    }

    function handleDateSearchable(state: boolean) {
        setIsDateSearchable(()=> state)
    }
    function handleHasTabs(state: boolean) {
        setHasTabs(()=> state)
    }



    useEffect(() => {
        const isMobileDevice = checkMobileDevice()
        if (!isMobileDevice) {
            window.addEventListener("resize", handleResize)
        }
        return () => {
            if (!isMobileDevice) {
                window.removeEventListener("resize", handleResize)
            }
        }
    }, [])

    useEffect(() => {
        setWeek({
            ...week, days: [
                getPreviousDay(1),
                getPreviousDay(2),
                getPreviousDay(3),
                getPreviousDay(4),
                getPreviousDay(5),
                getPreviousDay(6),
                getPreviousDay(7),
            ]
        })
    }, [])

    



    function handleSideBar(event: React.MouseEvent<HTMLDivElement>) {
        if (menuButtonRef.current && menuButtonRef.current.contains(event.target as Node)) {
            // debugger
            if (isMobileMenu) {
                console.log("current state:", isMobileMenu)
            }
            setIsMobileMenu(!isMobileMenu)
            return
        }
        if (sideBarRef.current && sideBarRef.current.contains(event.target as Node)) {
            return
        }
        setIsMobileMenu(false)
    }

    function handleActiveDashboardTab(tab: number): void {
        setActiveTab(tab)
    }
    function handleActiveSubMenu(sub?: { page: string, desc: string }): void {
        if (!sub) {
            setActiveSubMenu({ page: "", desc: "" })
            return
        }
        const { page, desc } = sub
        setActiveSubMenu({ page: page, desc: desc })
        console.log("page:", page, "desc:", desc)
    }



    return (
        <AppContext.Provider value={contextValue}>
            {isLoading ? (
                <>
                    <div>
                        loading...
                    </div>
                </>
            ) : (
                <>
                    {children}
                </>
            )}
        </AppContext.Provider>
    );
};

export default AppProvider
