"use client"
import AppContext from "@/components/Provider"
import SideBar from "./SideBar"
import NavBar from "./Nav"
import useContextHook from "@/hooks/useContextHook"
import { dashboardMenu } from "@/lib/constants"
import { useEffect, useState, useRef, useLayoutEffect } from "react"
import AlertDialogue from "./AlertDialogue"
import { usePathname, useRouter } from 'next/navigation'
import jwt from "jsonwebtoken"
import Image from "next/image"
import DateSelector from "./DateSelector"



export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    const { activeTab, activePage, sideBarRef, isMobileMenu, handleSideBar, dialogue, pageLoading, handlePageLoading, isDateSearchable } = useContextHook()
    const [isLoading, setIsLoading] = useState<boolean>(true)


    useEffect(() => {
        // setIsLoading(true)
        let token = localStorage.getItem("token");

        // remove bypass
        if (token) {
            const decodedToken = jwt.decode(token);
            debugger
            if (decodedToken && typeof decodedToken === "object" && "exp" in decodedToken) {
                const exp = decodedToken.exp;
                if (exp as number < new Date().getTime() / 1000) {
                    router.push("/")
                }
                else {
                    setIsLoading(false)
                }
            }
        } else {
            router.push("/")
        }
    }, [children])

    // if (isLoading) {
    //     return (
    //         <div className="flex justify-center items-center h-screen w-full">
    //             <div className="relative w-[10px] mt-[5px] h-[10px] animate-spin">
    //                 <Image alt="spinner" src="/images/refresh.svg" fill={true} />
    //             </div>
    //         </div>
    //     )
    // }


    return (
        <div onClick={(e) => { handleSideBar(e) }} className="flex flex-col w-full lg:flex-row gap-[40px] overflow-hidden h-screen">
            <div className="w-full lg:hidden px-[5px] z-[50]">
                <NavBar />
            </div>
            <div ref={sideBarRef} className={`transition-all bg-[#f9f9f9] min-w-[240px] linear duration-[1s] z-[40] lg:hidden h-full overflow-y-auto h-screen absolute ${isMobileMenu ? "left-[0px]" : "left-[-290px]"}`}>
                <SideBar />
            </div>
            <div className="hidden lg:block z-[40] bg-[#f9f9f9] overflow-hidden min-w-[240px] h-screen sticky top-0">
                <SideBar />
            </div>
            <main className="z-[30] flex flex-col overflow-hidden grow items-center bg-[#FDFDFD] gap-[40px]">
                <div className="flex borde justify-between px-[10px] lg:pr-[40px] z-[40] h-[87px] bg-[#FDFDFD] borde pt-[30px] borde w-full">
                    <div className="flex flex-col">
                        <h2 className="font-bold p-0 text-[#333333] text-[28px] leading-[38.25px]">{dashboardMenu[activeTab].title}</h2>
                        <h2 className="font-regular p-0 text-[#333333] text-[15px] leading-[38.25px]">{dashboardMenu[activeTab].subtitles?.[activePage].name}</h2>
                    </div>
                    {isDateSearchable && <DateSelector />}
                </div>
                <div className="flex w-full justify-center grow relative lgd:pr-[40px] overflow-auto">
                    {pageLoading && (
                        <div className="absolute z-[100] w-full h-full bg-white flex items-center justify-center">
                            <div className="relative w-[10px] mt-[5px] h-[10px] animate-spin">
                                <Image alt="spinner" src="/images/refresh.svg" fill={true} />
                            </div>
                        </div>
                    )}
                    {!pageLoading && (
                        children
                    )}
                </div>
            </main>
            <AlertDialogue props={dialogue} />
        </div>
    )
}