"use client"
import { dashboardMenu, agencyPageTabs } from "@/lib/constants"
import ButtonTab from "@/components/ButtonTab"
import { Fragment, useState } from "react"
import useContextHook from "@/hooks/useContextHook"




export default function AgencyLayout({ children }: { children: React.ReactNode }) {
    const { activeTab, activePage, hasTabs } = useContextHook()

    return (
        <div className="w-full borde flex flex-col relative gap-[2px]">
            <div className="w-full overflow-x-auto relative">
                {hasTabs && (
                    <section className={`borde w-fit h-[50px] flex flex-col md:w-full px-[3px] lg:px-0 relative mt-[7px]`}>
                        <div className="flex w-full borde gap-[30px] z-[40] h-full top-[1px] approvals-tab justify-start relative">
                            {dashboardMenu[activeTab].subtitles?.[activePage]?.tabName && agencyPageTabs[dashboardMenu[activeTab].subtitles[activePage].tabName].map((tab: any, index: number) => {
                                return (
                                    <Fragment key={index}>
                                        <ButtonTab tabKey={index} name={tab.name} url={tab.url} />
                                    </Fragment>
                                )
                            })}
                        </div>
                        <div className="border-b-[2px] z-[10] z-10 border-[#979797]">
                        </div>
                    </section>
                )}
            </div>
            <div className="mt-[2px] grow overflow-hidden w-full flex">
                {children}
            </div>
        </div>
    )
}