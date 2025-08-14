"use client"
import Image from "next/image"
import { SubtitleDataType } from "@/lib/types"
import useContextHook from "@/hooks/useContextHook"
import { useEffect, useState } from "react"
import { dashboardMenu } from "@/lib/constants"
import { useRouter } from "next/navigation"
import Link from "next/link"


export default function SubMenuItem({ sub, index }: { sub: SubtitleDataType, index: any }) {
    const router = useRouter()
    const { userInfo, activePage, activeTab, handleActiveDashboardTab, handleActiveRoute } = useContextHook()
    const [isActive, setIsActive] = useState(dashboardMenu[activeTab].subtitles?.[activePage].name == sub.name)

    function handleHover(action: string) {
        if (action == "in") {
            setIsActive(() => true)
            return
        }
        setIsActive(() => dashboardMenu[activeTab].subtitles?.[activePage].name == sub.name)
    }



    return (
        <Link href={sub.link}>
            <li onClick={()=>{handleActiveRoute(sub.parentPos, sub.idx)}} onMouseOut={() => { handleHover("out") }} onMouseOver={() => { handleHover("in") }} key={`${sub.idx}-${sub.name}`} className="flex cursor-pointer item-group justify-between">
                <div className="flex w-full h-[35px] items-center gap-[10px] cursor-pointer ">
                    <div className="h-[24px] w-[24px] relative">
                        <Image src={isActive ? sub.active : sub.inactive} alt="menu item icon" fill={true} />
                    </div>
                    <h2>{sub.name}</h2>
                </div>
            </li>
        </Link>
    )
}