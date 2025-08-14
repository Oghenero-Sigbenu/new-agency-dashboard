"use client"
import Image from "next/image"
import { CSVLink } from "react-csv"

type CustomButtonProps = {
    props: any
}
export default function CustomButton({ props }: CustomButtonProps) {
    const {type, text, disabled} = props


    if (type == "gradient") {
        return (
            <button disabled={disabled} className='bg-gradient-to-r from-[#EF6B25] to-[#F6BC18] text-[18px] active:bg-white font-pushpennyMedium font-500 text-white w-full h-full font-[400] text-[#ffffff] rounded-[23px]'>
                {text}
            </button>
        )
    }

    if (type == "file") {
        return (
            <button className="w-full h-full flex justify-between px-[10px] items-center text-[#6E7883] border border-[#6E7883] rounded-[24px] bg-[#FBF4EB] flex">
                <CSVLink
                    filename="data.csv"
                    data={""}
                    headers={[]}
                    className="flex justify-between w-full">
                    <h2 className="font-[500] font-pushPenny text-[14px]">Export CSV</h2>
                    <div className="w-[20px] h-[20px] relative">
                        <Image src='/icons/file-text.svg' alt="" fill/>
                    </div>
                </CSVLink>
            </button>
        )
    }
    if (type == "pdf") {
        return (
            <button className="w-full h-full flex justify-between px-[10px] border border-[#6E7883] items-center text-[#6E7883] rounded-[24px] bg-[#FBF4EB] flex">
                <h2 className="font-[500] font-pushPenny text-[14px]">Export PDF</h2>
                <div className="w-[20px] h-[20px] relative">
                    <Image src='/icons/file-pdf.svg' alt="" fill />
                </div>
            </button>
        )
    }
}