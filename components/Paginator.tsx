"use client"
import useContextHook from "@/hooks/useContextHook"
import Image from "next/image"

type PaginatorProps = {
  current: number;
  last: boolean;
  total: number;
  to: number;
  from: number;
  handlePage: (direction: string) => void
}



export default function Paginator({ current, last, total, to, from, handlePage }: PaginatorProps) {

  return (
    <div className="md:h-[44px] z-[70] gap-[10px] md:gap-0 w-full flex flex-col md:flex-row justify-between">
      {/* <div className="borde group border-[#93AFC2] relative w-[180px] h-[43px] rounded-[8px] flex items-center justify-around">
        <div className="absolute hidden bg-white top-[-207px] h-[204px] w-[180px] group-hover:flex flex-col p-[8px] rounded-[8px] border border-[#D2D7DD]">
          <FormControl
            sx={{ display: "flex", width: "100%", position: "relative" }}
          >
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            sx={{border:"2px solid black", display:"flex"}}
            value={value}
            onChange={handleChange}
            >
              {perPageCount.map((count: any, index: number) => {
                return (
                  <Fragment key={`${count.count} ${index}`}>
                    <FormControlLabel
                      sx={{
                        marginLeft: "1px",
                        width: "100%",
                        borderRadius: "6px",
                        '&:hover': {
                          backgroundColor: "#F1F6FB",
                        }
                      }}
                      value={count.count}
                      control={
                        <Radio
                          sx={{
                            color: "#0B4E78",
                            '&.Mui-checked': {
                              color: "#0B4E78",
                            }
                          }}
                          className="" />}
                      label={count.label}
                    />
                  </Fragment>
                )
              })}
            </RadioGroup>
          </FormControl>
        </div>
        <h2 className="relative">
          23 per page
        </h2>
        <button className="w-[16px] h-[16px] relative">
          <Image src="../images/caret-down-active.svg" alt="" fill={true} />
        </button>
      </div> */}


      <div className="border bg-white border-[#93AFC2] relative w-[189px] h-[43px] rounded-[8px] flex justify-between">
        <div className="relative text-[14px] leading-[19.12px] font-bolder flex items-center justify-center border-[#93AFC2] border-r w-[60%]">
          {`${from}-${to} of ${total}`}
        </div>
        <div className="flex justify-around grow items-center">
          <button onClick={() => { handlePage("prev") }} disabled={current == 1} className="relative w-[20px] h-[20px]">
            <Image src={current == 1 ? "/icons/caret-left-inactive.svg" : "/icons/caret-left-active.svg"} alt="" fill={true} />
          </button>
          <button onClick={() => { handlePage("next") }} disabled={last} className="relative w-[20px] h-[20px]">
            <Image src={last ? "/icons/caret-right-inactive.svg" : "/icons/caret-right-active.svg"} alt="" fill={true} />
          </button>
        </div>
      </div>


    </div>
  )
}