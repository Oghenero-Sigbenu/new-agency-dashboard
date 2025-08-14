"use client"
import Link from "next/link"

export default function ButtonTab({ name, activeTab, setTab, tabKey, link = false, url }: any) {
    return (
        <Link href={``}>
            <button className={`font-400 w-auto whitespace-nowrap  z-30 h-[45px] borde font-book text-gray leading-[23.44px] text-[18px] flex items-center`}>
                {name}
            </button>
        </Link>
    )
}