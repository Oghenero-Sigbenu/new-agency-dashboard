"use client"
import CustomButtons from "@/components/CustomButtons"
import Image from "next/image"
import CustomizedTables from "@/components/TableBuilder"
import useSWR, { mutate } from 'swr'
import axios from 'axios';
import { useEffect, useRef, useState } from "react"
import useCustomSearchHook from "@/hooks/useSearchInput"
import useContextHook from "@/hooks/useContextHook"
import Paginator from "@/components/Paginator"

export default function AgentManagement() {
    const [page, setPage] = useState({ current: 0, last: false, total: 0, to: 0, from: 0, handlePage: handlePage })
    const controllerRef = useRef<AbortController | null>(null);
    const { handleDialogue } = useContextHook()
    const [agentsLoading, setAgentsLoading] = useState(true)
    const searchFieldTimeoutId = useRef<NodeJS.Timeout | null>(null)
    const [searchInput, setSearchInput] = useState({ value: "", isSearching: false })
    const { searchValue, isSearching, result } = useCustomSearchHook(searchInput.value, searchInput.isSearching)
    const [agents, setAgents] = useState<any>([])
    const searchField = useRef<HTMLInputElement | null>(null)

    useEffect(() => {
        if (searchInput.value) {
            searchAgents()
            return
        }
        getAgents()
    }, [page.current])

    function handlePage(direction: string) {
        if (direction == "next") {
            setPage((currentState) => {
                const newPage = currentState.current + 1
                return { ...currentState, current: newPage }
            })
            return
        }
        setPage((currentState) => {
            const newPage = currentState.current - 1
            return { ...currentState, current: newPage }
        })
    }


    // functions to fetch agents data and handle search

    function debouncedSearch(query: string, searchApi: (query: string, controller: AbortController, currentPage?: number) => Promise<any>, delay = 500) {
        clearTimeout(searchFieldTimeoutId.current as NodeJS.Timeout);

        // Set a new timeout to trigger the API call after the delay
        searchFieldTimeoutId.current = setTimeout(() => {
            if (controllerRef.current) {
                controllerRef.current.abort();
            }
            const controller = new AbortController();
            controllerRef.current = controller;
            searchApi(query, controller, 1)
        }, delay);
    }

    // async function searchAgents(query: string, controller: AbortController, currentPage?: number) {
    //     const { token } = JSON.parse(localStorage.getItem("user") || "")
    //     setAgentsLoading(true)
    //     // debugger
    //     try {
    //         const res = await fetch("/api/search-members", {
    //             method: "POST",
    //             headers: {
    //                 "Content-Type": "application/json",
    //                 "Authorization": token
    //             },
    //             body: JSON.stringify({ query: query, page: currentPage || page.current }),
    //             signal: controller.signal,
    //         })
    //         const data = await res.json()
    //         // debugger
    //         //   setMembers(data.members.data.data)
    //         setPage({ ...page, last: data.members.data.meta.last_page == page.current, total: data.members.data.meta.total, from: data.members.data.meta.from || "0", to: data.members.data.meta.to || "0" })
    //         setAgentsLoading(false)
    //     } catch (error: any) {
    //         setAgentsLoading(false)
    //         //   handleDialogue("Error fetching members data. Refresh page", false, "")
    //     }
    // }

    function searchFieldSearch(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === "Enter" && searchInput.value != "") {
            debugger
            e.preventDefault(); // Prevent default Enter behavior (e.g., form submission)
            searchAgents();
        }
    }

    async function searchAgents() {
        const { token } = JSON.parse(localStorage.getItem("admin") || "")
        // debugger
        setAgentsLoading(true)
        try {
            const res = await fetch("/api/search-agents", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token
                },
                body: JSON.stringify({ page: page.current, pattern: searchInput.value }),
            })
            const data = await res.json()
            // debugger
            // localStorage.setItem("test agent: ", JSON.stringify(data.agents.data[0]))
            setAgents(data.agents.data)
            // setSearchInput((current: any) => ({ ...current, value: "" }))
            //   setPage({ ...page, last: data.members.data.meta.last_page == page.current, total: data.members.data.meta.total, from: data.members.data.meta.from || "0", to: data.members.data.meta.to || "0" })
            setAgentsLoading(false)
        } catch (error: any) {
            setAgentsLoading(false)
            handleDialogue("Error fetching Agents data. Refresh page", false, "")
        }
    }


    const handleSearchInput = (event: any) => {
        const value = event.target.value
        setSearchInput(prev => ({ ...prev, value: value }))
        if(value == "") {
            setPage((currentPageState: any)=>({...currentPageState, current: 0}))
            getAgents()
        }
        // debouncedSearch(value, searchAgents)
    }

    async function getAgents() {
        const { token } = JSON.parse(localStorage.getItem("admin") || "")
        // debugger
        setAgentsLoading(true)
        try {
            const res = await fetch("/api/fetch-all-agents", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token
                },
                body: JSON.stringify({ page: page.current }),
            })
            const data = await res.json()
            // debugger
            localStorage.setItem("test agent: ", JSON.stringify(data.agents.data[0]))
            setAgents(data.agents.data)
            //   setPage({ ...page, last: data.members.data.meta.last_page == page.current, total: data.members.data.meta.total, from: data.members.data.meta.from || "0", to: data.members.data.meta.to || "0" })
            setAgentsLoading(false)
        } catch (error: any) {
            setAgentsLoading(false)
            handleDialogue("Error fetching Agents data. Refresh page", false, "")
        }
    }

    return (
        <div className="flex flex-col  w-full relative grow ">
            <section className={`px-2  flex justify-center w-full z-[30] sticky top-0 bg-white py-[2px]`}>
                <section className={`px-[40px]  mdxl:px-[10px] pt-2 pb-2 w-fit md:w-full h-fit lg:gap-[5px] xl:gap-0 flex flex-col xl:flex-row justify-between items-center rounded-[48px] bg-[#F3F3F3] md:pr-[60px]`}>
                    <div className={`xl:w-[280px] lg:w-full flex h-[40px] bg-white rounded-[20px] px-2 relative flex items-center justify-between`}>
                        <input ref={searchField} onKeyDown={(e)=>{searchFieldSearch(e)}} onChange={(e) => { handleSearchInput(e) }} value={searchInput.value} className="search-tab rounded-[20px] w-[80%]" placeholder=" Search Data" />
                        <button className="w-[28px] h-[28px] relative">
                            <Image src='/icons/search-icon.svg' alt="" fill />
                        </button>
                    </div>
                    <div className={`grow  flex flex-col lg:mt-0 mt-[10px] w-full lg:flex-row lg:justify-end gap-[10px] lg:h-[35px]`}>
                        <div className={`h-[35px] w-full lg:w-[200px]`}>
                            <CustomButtons props={{ type: "file" }} />
                        </div>
                        <div className="h-[35px]  w-full lg:w-[200px]">
                            <CustomButtons props={{ type: "pdf" }} />
                        </div>
                        <div className={`h-[35px]   w-full lg:w-[200px]`}>
                            <CustomButtons props={{ disabled: true, text: "+ Add New Agents", type: "gradient" }} />
                        </div>
                    </div>
                </section>
            </section>

            <div className="w-full overflow-x-auto z-[20] mt-[10px] relative">
                {agentsLoading && <div className="w-full h-full flex justify-center items-center">Loading Agents...</div>}

                {!agentsLoading && (
                    <div className="w-[1145px] borde flex flex-col">
                        <CustomizedTables tableType="agents" data={agents} />
                    </div>
                )
                }
            </div>
            <div className={`z-[250] ${agentsLoading ? "mt-auto mb-[5px]" : "sticky mt-[15px] bottom-[5px]"} flex justify-end w-full`}>
                <div>
                    <Paginator {...page} />
                </div>
            </div>
        </div>
    )
}