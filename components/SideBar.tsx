import Image from "next/image"
import useContextHook from "@/hooks/useContextHook"
import { DashboardMenuType, SubtitleDataType } from "@/lib/types"
import { Fragment, useEffect, useLayoutEffect, useState } from "react"
import SideBarItem from "./SideBarItem"
import { dashboardMenu } from "@/lib/constants"


export default function SideBar() {
    // const { dashboardMenuItems, handleActiveDashboardTab } = useContextHook()


    return (
        <nav className="bg-[#f9f9f9] borde flex flex-col h-full w-[248px] pl-[40px] pt-[20px] shadow-lg gap-[33.60px] overflow-y-auto pb-[20px]">
            <button className="flex w-[66px] h-[66px] rounded-[50%] relative">
                <Image src="/icons/payrail-logo-circle.svg" alt="logo icon button" fill />                
            </button>

            <ul className="flex flex-col pb-[5px] w-[217px] ">
                {dashboardMenu.map((item: DashboardMenuType, index: number) => {
                    return (
                        <Fragment key={index}>
                            <SideBarItem item={item} index={index} />
                        </Fragment>
                    )
                })}
            </ul>
        </nav>
    )
}