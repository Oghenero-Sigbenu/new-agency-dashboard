"use client"

import useContextHook from "@/hooks/useContextHook"
import { useState, useEffect, useLayoutEffect } from "react"






export default function ViewAgent() {
    const {hasTabs, isDateSearchable, handleHasTabs, handleDateSearchable, setIsDateSearchable} = useContextHook()

    useLayoutEffect(()=>{
        handleDateSearchable(false)
        handleHasTabs(false)
    }, [])
    return (
        <div>View single Agent</div>
    )
}