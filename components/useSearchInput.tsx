"use client"

import { useEffect, useState } from "react";

export default function useCustomSearchHook(value: string, isSearching: boolean) {
    const [searchInput, setSearchInput] = useState({ searchValue: "", isSearching: false, result: {} })

    useEffect(() => {
        setSearchInput({ ...searchInput, searchValue: value, isSearching: isSearching })
    }, [value, isSearching])


    function handleInputValue(value: string) {
        setSearchInput({ ...searchInput, searchValue: value })
    }


    return searchInput;
};