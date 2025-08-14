import { IconButton, Select, SelectChangeEvent, styled, TextField } from "@mui/material";
import React, { Fragment, useRef, useState } from "react"
import Image from "next/image";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import dayjs, { Dayjs } from "dayjs";

type InputBuilderProps = {
    name: string;
    label: string;
    handleChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> | SelectChangeEvent<any>, section?: string) => void;
}

const CssTextField = styled(TextField)({
    '& .MuiInputBase-input': {
        color: '#0B4E78',
        // border:"1px solid #E0E0E0",
        // height:"100%"
    },
    '& .MuiInputLabel-root': {
        color: '#E0E0E0',
        // fontWeight: "bold",
    },
    '& .MuiInputLabel-root.Mui-focused': {
        color: '#E0E0E0',
    },
    '& .MuiOutlinedInput-root': {
        '& fieldset': {
            // border: "1px solid #E0E0E0",
            border: "none",
            height: "60px"
        },
        '&:hover fieldset': {
            // border: "none",
            border: "1px solid #E0E0E0",
        },
        '&.Mui-focused fieldset': {
            // border: "none",
            border: "1px solid #E0E0E0",
        },
    },
})
const CssSelectField = styled(Select)({
    '& .MuiInputLabel-root': {
        color: '#E0E0E0', // Set the label color
    },
    '& .MuiInputLabel-root.Mui-focused': {
        color: '#E0E0E0', // Maintain label color when focused
    },
    '& .MuiOutlinedInput-notchedOutline': {
        border: 'none', // Remove the border
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
        border: 'none', // Remove the border on hover
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        border: 'none', // Remove the border when focused
    },
    '& .MuiSelect-select': {
        padding: '8px 12px', // Adjust padding to match your custom design
    },
    width: '100%', // Ensure it takes the full width of the parent container
    height: "100%"
})




export default function DateComponent({ name, label, handleChange }: InputBuilderProps) {
    const [dateValue, setDateValue] = useState<Dayjs | string>(name == "from" ? dayjs().subtract(1, 'day') : dayjs());


    function handleDate(value: Dayjs) {
        const formattedDate = value ? value.toDate().toISOString().split("T")[0] : ""
        setDateValue(value)
        // handleChange({ target: { name: name, value: formattedDate } } as React.ChangeEvent<HTMLInputElement>)
    }

    const handleDateChange = (newValue: Dayjs, position: string) => {
        const formattedDate = newValue.format('YYYY-MM-DD');
        // setEditMenu({ ...editMenu, item: { ...editMenu.item, [position]: formattedDate } })
    }


    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
                sx={{
                    width: "100%",
                    "& .MuiInputBase-root": {
                        border: "none",
                        padding: "0px",
                        "& fieldset": {
                            border: "none",
                        },
                    },
                    "& .MuiInputAdornment-root": {
                        display: "none", // Hides default date picker icon
                    },
                    "& label": {
                        display: "none", // Hides the label
                    },
                }}
                value={dateValue as Dayjs}
                onChange={(newValue) => handleDate(newValue as Dayjs)}
                slots={{
                    openPickerIcon: () => (
                        <span>
                            <img
                                src="/icons/calendar.svg" // Replace with your custom image URL
                                alt="picker icon"
                                style={{ width: "24px", height: "24px" }} // Customize the size
                            />
                        </span>
                    ),
                    // textField: (params) => <TextField {...params} variant="outlined" hiddenLabel />,
                }}
                slotProps={{
                    field: {
                        clearable: true,
                        name: name,
                    },
                }}
            />
        </LocalizationProvider>
    )
}