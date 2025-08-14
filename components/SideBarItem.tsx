"use client"
import Image from "next/image"
import { DashboardMenuType, SubtitleDataType } from "@/lib/types"
// import SubMenuItem from "./SubMenu"
import { useState, useEffect, useLayoutEffect, Fragment } from "react"
import useContextHook from "@/hooks/useContextHook"
import Link from "next/link"
import { useRouter, usePathname } from 'next/navigation'
import SubMenuItem from "./SubMenu"


export default function SideBarItem({ index, item }: { index: number, item: DashboardMenuType }) {
    const { userInfo, activeTab, handleActiveDashboardTab, handleActiveSubMenu, handlePageLoading } = useContextHook()
    const [height, setHeight] = useState<number | undefined>(25)
    const [ishovered, setHovered] = useState<boolean>(false)
    const router = useRouter()

    const isActive = activeTab == index ? true : false


    useLayoutEffect(() => {
        if (!isActive) {
            setHeight(() => {
                return 25
            })
            return
        }

        setHeight(() => {
            return 30 + 10 + ((item.subtitles as Array<SubtitleDataType>).length * 34)
        })

    }, [isActive])

    function handleHeight(size: string) {
        if (isActive) {
            return
        }

        if (size == "full" && item.subtitles) {
            setHeight(() => {
                return 30 + 10 + ((item.subtitles as Array<SubtitleDataType>).length * 34)
            })
            return
        }

        setHeight(() => {
            return 25
        })
    }

    function handleHover(state: boolean) {
        if (isActive) {
            return
        }
        setHovered(() => {
            return state
        })
    }

    function handleRoute(link: string, index: number) {
        handleActiveSubMenu()
        handleActiveDashboardTab(index)
        router.push(link)
        handlePageLoading(true)
    }


    return (
        <div onMouseOut={() => { handleHeight("") }} onMouseOver={() => { handleHeight("full") }} style={{ height: `${height}px` }} key={index} className={` flex overflow flex-col w-full group transition-all linear overflow-hidden duration-[1s]`}>
            <div className="flex justify-between gap-[10px] cursor-pointer items-center pr-[5px] ">
                <h2 className="font-medium text-[16px] leading-[18px]">{item.title}</h2>
                <div className={`${isActive ? "h-[2px] bg-black rounded-[10px] grow" : "hidden"}`}></div>
            </div>

            {
                item.subtitles?.map((sub: any, index: number) => {
                    return (
                        <Fragment key={`${index}-`}>
                            <SubMenuItem sub={sub} index={index} />
                        </Fragment>
                    )
                })
            }

            {/* {isActive && (
                item.subtitles?.map((sub: any, index: number) => {
                    return (
                        <Fragment key={`${index}-`}>
                            <SubMenuItem sub={sub} index={index} />
                        </Fragment>
                    )
                })
            )}  */}
        </div>
    )
}