"use client"
import useContextHook from "@/hooks/useContextHook"
import Image from "next/image"
import { getFormattedDate } from "@/lib/helpers"
import DateComponent from "./DateComponent"



export default function DateSelector({ }) {
    const { week } = useContextHook()
    return (
        <section className="flex justify-between borde flex-col relative w-full h-fit gap-[2px] items-end md:flex-row md:items-start md:gap-0 md:w-[405px]">
            <div className="w-[144px] group  fle h-[50px] overflow-hidden transition-all linear 2s borde hover:h-[315px] z-[70] rounded-[8px] relative flex-col gap-[5px] items-center">
                <div className="flex h-[50px] pl-[2px] border border-[gray] w-full rounded-[8px] items-center justify-between">
                    <div className="font-[500] text-[16px] leading-[26px] cursor-pointer font-pushpennyMedium">{week.current}</div>
                    <div className="flex justify-center relative items-center w-[24px] h-[24px]">
                        <div className="relative cursor-pointer w-[25.5px] h-[65.5px]">
                            <div className=" m-auto mt-[25px] relative w-[15px] h-[15px]">
                                <Image src="/icons/caret-down.svg" alt="" fill />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative bg-[#ffffff] h-fit w-[144px] rounded-[8px]">
                    <div className="pb-4 bg-[#ffffff] z-40 flex flex-col h-[250px] w-[144px] mt-[1px] rounded-[8px] border">
                        <ul className="w-full h-[200px] flex flex-col justify-around items-center">

                            {week.days.map((day: any, index: any) => {
                                return <li key={index} className="h-[20%] hover:bg-[#dddddd] bg-[#ffffff] cursor-pointer z-40 cursor-pointer w-[90%] border-b flex justify-center items-end border-[#dddddd] font-400 font-pushpennyMedium text-[18px] leading-[22px]">{getFormattedDate(day, "week")}</li>

                            })}

                        </ul>
                    </div>
                </div>
            </div>
            <div className="relative flex w-[253px] border border-[gray] h-[50px] group rounded-[8px]">
                <div className="w-[49%] border-r-[0.5px] h-full flex items-center justify-center font-pushpennyMedium font-500 cursor-pointer text-[16px] leading-[26px]">
                    <DateComponent name="from" label="From" />
                </div>
                <div className="w-[49%] border-l-[0.5px] h-full flex items-center justify-center font-pushpennyMedium font-500 cursor-pointer text-[16px] leading-[26px]">
                    <DateComponent name="to" label="From" />
                </div>
            </div>
        </section>
    )
}