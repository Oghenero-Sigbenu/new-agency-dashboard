"use client"
import React, { useEffect, useState } from "react"
import axios from "axios"
import { CircularProgress, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput, TextField } from "@mui/material"
import useContextHook from "@/hooks/useContextHook"
import { useRouter } from "next/navigation"
import Image from "next/image";
import AlertDialogue from "@/components/AlertDialogue"




export default function Home() {
  const { handleDialogue, dialogue } = useContextHook()
  const [loginDetails, setLoginDetails] = useState<{ username: string, password: string }>({ username: "", password: "" })
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [showPassword, setShowPassword] = React.useState(false);
  const router = useRouter()
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  }
  const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  }

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    // debugger

    try {
      let login = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}auth/login`, loginDetails)
      // debugger
      if(login.status == 200 && login.data.status == "NOT_FOUND" || login.status == 200 && login.data.status == "BAD_REQUEST") {
        handleDialogue("Login info incorrect", false, "")
        setIsLoading(false)
        return
      }
      if (login.status == 200 && login.data.status === "SUCCESS") {
        const adminData = {
          token: login.data.token,
          role: login.data.data.role.name,
          permissions: login.data.data.role.permissions,
        }
        localStorage.setItem("admin", JSON.stringify(adminData))
        localStorage.setItem("token", login.data.token)
        router.push("/dashboard/agency/agent-management")
        // setIsLoading(false)
        return
      } 
      throw ({message: "Error logging in"})
    } catch (error: any) {
      handleDialogue("Something went wrong", false, "")
      // console.log("login error: ", error)
      setIsLoading(false)
    }
  }

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setLoginDetails({ ...loginDetails, [e.target.name]: e.target.value });
  }




  return (
    <div className="w-full h-full flex flex-col items-center p-[20px] h-full">
      <div className='flex flex-col items-center px-[20px] w-full py-[5px] '>
        <section className='flex m-auto w-fit min-h-logo-height py-1 px-1 items-center'>
          <div className=' relative w-[44px] h-[53px]'>
            <Image src="/icons/logo-icon-gradient.svg" alt="logo" fill />
          </div>
          <div className=' relative ml-[10px] w-[109px] h-[37px]'>
            <Image src="/icons/payrail-logo-black.svg" alt="logo" fill />
          </div>
        </section>
      </div>

      <form
        id="container"
        onSubmit={login}
        className="mt-[80.04px] flex flex-col w-full lg:w-[529px] min-h-[555px] shadow-md rounded-[48px]"
      >
        {/* Login Toggle */}
        <section className="flex justify-center h-[61px] w-full w-[90%] lg:w-[307px] items-center box-border m-auto mt-[30px] rounded-[30.5px] bg-[#f9f9f9]">
          <section className="w-[159px] h-[49px] rounded-[24.5px] flex items-center text-[los] justify-center bg-gradient-to-r text-[#ffffff] from-[#EF6B25] to-[#F6BC18]">
            Log in
          </section>
        </section>

        {/* Welcome Message */}
        <section className="flex flex-col">
          <section className="font-pushpennyMedium text-[20px] md:text-[30px] text-center">
            Welcome back, Admin
          </section>
          <section className="text-center mt-[30px] font-pushpennyBook text-[12px] leading-[15.62px] font-[400] w-3/5 self-center">
            Please, check your browser’s address bar to be sure you’re on
            https://agencyadm.payrail.co
          </section>

          {/* Input Fields */}
          <div className="flex flex-col mt-[20px] lg:mt-[50px] w-full gap-[20px]">
            {/* Email Input */}
            <section className="w-[90%] md:w-[427px] h-[57px] relative justify-between bg-[#f9f9f9] pr-6 border border-gray-300 m-auto rounded-[28.5px] flex items-center">
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={loginDetails.username}
                onChange={(e) => handleFormChange(e)}
                className="ml-6 bg-transparent w-4/5 border-none outline-none text-gray-700 placeholder-gray-500"
              />
            </section>

            {/* Password Input */}
            <section className="w-[90%] md:w-[427px] h-[57px] relative justify-between bg-[#f9f9f9] pr-6 border border-gray-300 m-auto rounded-[28.5px] flex items-center">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={loginDetails.password}
                onChange={(e) => handleFormChange(e)}
                className="ml-6 bg-transparent w-4/5 border-none outline-none text-gray-700 placeholder-gray-500"
              />
              <button
                type="button"
                className="text-gray-500 text-sm font-medium"
                onClick={handleClickShowPassword}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </section>
          </div>
        </section>

        {/* Actions */}
        <section className="mt-[30px] gap-[20px] lg:gap-0 m-auto w-[90%] md:w-[425px] flex items-center justify-between">
          <section className="font-pushpennyBook text-[12px] leading-[15.62px]">
            Forget password?{" "}
            <span onClick={() => { }} className="underline cursor-pointer text-yellow">
              Reset now
            </span>
          </section>
          <button
          disabled = {isLoading}
            type="submit"
            className="bg-gradient-to-r from-[#EF6B25] to-[#F6BC18] active:bg-white active:text-[#F6BC18] text-white w-[126px] h-[46px] font-[400] text-[#ffffff] rounded-[23px]"
          >
            Login
            {isLoading && <CircularProgress size={15} style={{ color: "white", marginLeft: "10px" }} />}
          </button>
        </section>
      </form>

      <AlertDialogue props={dialogue} />

    </div>
  );
}
