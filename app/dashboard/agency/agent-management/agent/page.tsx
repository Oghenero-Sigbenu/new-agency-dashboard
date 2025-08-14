"use client"

import useContextHook from "@/hooks/useContextHook"
import { useState, useEffect, useLayoutEffect } from "react"






export default function ViewAgent() {
    const { handleHasTabs, handleDateSearchable, setIsDateSearchable } = useContextHook()

    useLayoutEffect(() => {
        handleDateSearchable(false)
        handleHasTabs(false)
    }, [])
    return (
        <section className={`flex px-4 flex-col mt-[35px]  gap-[3%] lg:flex-row w-full`}>
            <div className="flex  flex-col w-full lg:w-[47%]">
                <div className="w-full gap-[7px] h-[520px] flex flex-col">
                    {/* <div className="w-full rounded-[48px] h-[80px] lg:h-[61px] flex flex-col lg:flex-row justify-around items-center bg-[#F9F9F9] pl-[30px] pr-[13px] ">
                        <h2 className="font-pushpennyBook text-[14px] lg:text-[18px] font-[400] leading-[14px]">{agentData?.agent.firstName} {agentData?.agent.lastName}'s wallet details</h2>
                        <div className="w-[134px] h-[35px]">
                            <UserButton type="gradient" text="System split" />
                        </div>
                    </div>
                    <div className=" flex border border-[#E8E8E8] flex-col rounded-[10px]">
                        <div className="px-4 flex py-4 flex-col">
                            <div className="flex justify-between">
                                <h2 className="font-pushpennyBook font-[400] text-[#161616] text-[11px] lg:text-[12px]">TRADING BALANCE</h2>
                                <div className="flex relative">
                                    <div className="relative w-[24px] h-[24px]">
                                        <ImageHolder src="/icons/configurations.svg" />
                                    </div>
                                    <h2 className="font-pushpennyMedium text-[11px] lg:text-[13px] font-[500] leading-[24px]">Commission Configurations</h2>
                                </div>
                            </div>
                            <div className="font-[500] text-[40px] font-pushpennyMedium leading-[52px]"> {agentData?.wallet?.balance ? dataFormat(agentData.wallet.balance) : "₦0.00"}</div>
                            <div className="w-[210px] h-[50px] pl-4 justify-center border border-[#E8E8E8] rounded-[10px] flex flex-col">
                                <h2 className="font-pushpennyBook text-[8px] text-[#6E7883] font-[400] leading-[10px]">commission balance</h2>
                                <h2 className="text-[20px] font-pushpennyMedium text-[#6E7883] font-[500] ">{agentData?.wallet?.commission?.balance ? dataFormat(agentData.wallet.commission.balance) : "₦0.00"}</h2>
                            </div>
                        </div>
                        <div className="w-full justify-between p-4 h-[258px] bg-[#FBF4EB] flex flex-col rounded-[10px]">
                            <h2 className="font-pushpennyBook text-[12px] font-[400] text-[#6E7883] leading-[15px]">BANK ACCOUNT DETAILS</h2>
                            <div className="flex justify-between">
                                <h2 className="font-pushpennyBook text-[18px] font-[400] text-[#6E7883] leading-[15px]">ACCOUNT NUMBER</h2>
                                <h2 className="font-pushpennyBook text-[18px] font-[400] text-[#6E7883] leading-[15px]">{agentData?.wallet?.externalAccountNo || "n/a"}</h2>
                            </div>
                            <div className="flex justify-between">
                                <h2 className="font-pushpennyBook text-[18px] font-[400] text-[#6E7883] leading-[15px]">ACCOUNT NAME</h2>
                                <h2 className="font-pushpennyBook text-[18px] font-[400] text-[#6E7883] leading-[15px]">{agentData?.wallet?.externalAccountName || "n/a"}</h2>
                            </div>
                            <div className="flex justify-between">
                                <h2 className="font-pushpennyBook text-[18px] font-[400] text-[#6E7883] leading-[15px]">BANK NAME</h2>
                                <h2 className="font-pushpennyBook text-[18px] font-[400] text-[#6E7883] leading-[15px]">{agentData?.wallet?.externalBankName || "n/a"}</h2>
                            </div>
                            <div className="w-[95%] flex self-center h-[36px]">
                                <UserButton type="transaction" onClick={() => { router.push(`/dashboard/agency/agent-management/agents/transaction-history`) }} />
                            </div>
                        </div>
                    </div> */}
                </div>
                <div className="w-full h-[513px] gap-[7px] flex flex-col">
                    {/* <div className="w-full rounded-[48px] h-[80px] lg:h-[61px] flex flex-col lg:flex-row justify-around items-center bg-[#F9F9F9] pl-[30px] pr-[13px] ">
                        <h2 className="font-pushpennyBook text-[14px] lg:text-[18px] font-[400] leading-[14px]">{`${agentData?.agent.firstName} ${agentData?.agent.lastName}'s wallet details`}</h2>
                    </div>
                    <div className=" flex border grow border-[#E8E8E8] flex-col rounded-[10px]">
                        <div className="grow w-full justify-around p-4 flex flex-col">
                            <h2 className="font-pushpennyBook text-[12px] font-[400] leading-[14px] text-[#6E7883]">
                                Manage user account activities
                            </h2>
                            <ul className="flex justify-between border-b border-[#FBF4EB] w-full xl:w-[90%]">
                                <li className="font-pushpennyBook  text-[12px] font-[400] leading-[15px]">STATUS</li>
                                <li className="font-pushpennyBook text-[12px] font-[400] leading-[15px]">CREATED ON</li>
                                <li className="font-pushpennyBook text-[12px] font-[400] leading-[15px]">LAST LOGIN</li>
                                <li className="font-pushpennyBook text-[12px] font-[400] leading-[15px]">LIEN STATUS</li>
                            </ul>
                            <div className="flex justify-between w-full">
                                <div className="w-[40px] text-center   font-pushpennyBook text-[18px] font-[400] leading-[23px] text-[#6E7883] ">{agentData?.agent.status}</div>
                                <div className="w-[80px] xl:w-[100px]  font-pushpennyBook text-[18px] font-[400] leading-[23px] text-[#6E7883] ">
                                    {agentData?.agent.dateCreated == null ? "n/a" : dateFormatter(agentData?.agent.dateCreated)}
                                </div>
                                <div className="w-[80px] xl:w-[100px]  font-pushpennyBook text-[18px] font-[400] leading-[23px] text-[#6E7883] ">
                                    {agentData?.agent.lastLoginDate == null ? "n/a" : dateFormatter(agentData?.agent.lastLoginDate)}
                                </div>
                                <div className="w-[60px] xl:w-[100px] lg:w-[40px]  font-pushpennyBook text-[18px] font-[400] leading-[23px] text-[#6E7883] ">{agentData?.agent.onLien ? "YES" : "NO"}</div>
                            </div>
                        </div>
                        <div className="w-full relative justify-between p-4 lg:h-[270px] bg-[#FBF4EB] flex flex-col rounded-[10px]">
                            <div className="w-full flex flex-col items-center gap-[7px]">
                                <h2 className="font-pushpennyBook text-[12px] font-[400] leading-[15px]">ACTIONS</h2>
                                <div className="border-t-[1px] border-white flex flex-col lg:flex-row w-full">
                                    <div className="w-full lg:w-[50%] lg:border-r-[0.5px] lg:border-white flex flex-col p-[10px] items-center lg:items-start">
                                        <h2 className="font-pushpennyBook text-[18px] text-[#6E7883] font-[400] leading-[15px]">ACTIVATE</h2>
                                        <div className="w-[153px] lg:w-full flex flex-col items-center lg:flex-row justify-between xl:w-full lg:h-[36px] mt-[17px]">
                                            <h2 className="font-pushpennyBook text-[18px] text-[#6E7883] font-[400] leading-[15px]">Account Status</h2>
                                            <div>
                                                <Toggler toggleRef={accountToggle} onClick={(e) => { toggler(e, accountStatus, "account", "status", "api", "account") }} id={id} toggled={accountStatus.account} />
                                            </div>
                                        </div>
                                        <div className="w-[153px] lg:w-full flex flex-col items-center lg:flex-row justify-between lg:h-[36px] mt-[17px]">
                                            <h2 className="font-pushpennyBook text-[18px] text-[#6E7883] font-[400] leading-[15px]">Lien Status</h2>
                                            <div >
                                                <Toggler toggleRef={lienToggle} onClick={(e) => { toggler(e, lienStatus, "lien", "status", "api", "lien") }} id={id} toggled={lienStatus == undefined ? false : lienStatus.lien} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-full lg:w-[50%] lg:border-l-[0.5px] lg:border-white flex flex-col p-[10px] items-center lg:items-start">
                                        <h2 className="font-pushpennyBook text-[18px] text-[#6E7883] font-[400] leading-[15px]">RESET</h2>
                                        <div className="w-[153px] lg:w-[113px] xl:w-[153px] h-[36px] mt-[17px]">
                                            <UserButton text="Password" type="edit" onClick={() => {
                                                agentHandler(true, "action", {
                                                    caution: `You are about to RESET PASSWORD OF ${agentData.agent.firstName} ${agentData.agent.lastName}'s account`,
                                                    action: "delete",
                                                    endPoint: `${testEnv}v1/agent/${id}/reset_password`,
                                                    reason: false,
                                                    onClick: patchApi,
                                                    trigger: triggerReload,
                                                    text: "Reset PASSWORD"
                                                },
                                                    data.id)
                                            }} />
                                        </div>
                                        <div className="w-[153px] lg:w-[113px] xl:w-[153px] h-[36px] mt-[12px]">
                                            <UserButton text="PIN" type="edit" onClick={() => {
                                                agentHandler(true, "action", {
                                                    caution: `You are about to RESET PIN OF ${agentData.agent.firstName} ${agentData.agent.lastName}'s account`,
                                                    action: "delete",
                                                    endPoint: `${testEnv}v1/agent/${id}/reset_pin`,
                                                    reason: false,
                                                    onClick: patchApi,
                                                    trigger: triggerReload,
                                                    text: "Reset PIN"
                                                },
                                                    data.id)
                                            }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> */}
                </div>
                <div className="gap-[7px] flex flex-col mt-[20px] w-full min-h-[210px] overflow-y-auto">
                    {/* <div className="w-full rounded-[48px] h-[80px] lg:h-[61px] flex flex-col lg:flex-row justify-around items-center bg-[#F9F9F9] pl-[30px] pr-[13px] ">
                        <h2 className="font-pushpennyBook text-[18px] font-[400] leading-[14px]">Device Information</h2>
                    </div>

                    <div className=" flex p-4 border min-h-[200px] overflow-y-auto border-[#E8E8E8] flex-col rounded-[10px]">
                        <h2 className="font-pushpennyBook text-[12px] text-[#6E7883]">Monitor user's login information</h2>
                        <div className="flex w-full justify-between">
                            <h2 className="font-pushpennyBook text-[12px] font-[400] leading-[15px]">DEVICE ID</h2>
                            <h2 className="font-pushpennyBook text-[12px] font-[400] leading-[15px]">ACTION</h2>
                        </div>
                        {agentData?.devices?.map((device, index) => {
                            if (!device.deviceId) {
                                return
                            }

                            return (
                                <div key={index} className="flex justify-between border-b-[1px] border-[#D8D8D8] mt-[30px] h-[57px] items-start w-full">
                                    <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{device.deviceId}</h2>
                                    <div className="w-[98px] h-[30px]">
                                        <UserButton type="delete" small={true} onClick={() => {
                                            agentHandler(true, "action", {
                                                caution: `You are about to delete ${agentData.agent.firstName} ${agentData.agent.lastName}'s device information`,
                                                action: "delete",
                                                endPoint: `${testEnv}v1/agent/${id}/device/${device.id}`,
                                                reason: false,
                                                onClick: deleteApi,
                                                trigger: triggerReload,
                                                text: "Delete"
                                            },
                                                data.id)
                                        }} />
                                    </div>
                                </div>
                            )
                        })}

                    </div> */}
                </div>
            </div>
            {/* <div className="flex flex-col w-full mt-[20px] lg:mt-0 lg:w-[50%]">
                    <div className="flex min-h-[250px] xl:min-h-[513px] justify-between flex-col xl:flex-row w-full">
                        <div className="w-full xl:w-[49%] xl:h-full">
                            <div className="w-full min-h-[513px] gap-[7px] flex flex-col">
                                <div className="w-full rounded-[48px] h-[80px] lg:h-[61px] flex flex-col lg:flex-row justify-around items-center bg-[#F9F9F9] pl-[30px] pr-[13px] ">
                                    <h2 className="font-pushpennyBook text-[18px] font-[400] leading-[14px]">Agent Information</h2>
                                </div>
                                <div className=" flex grow flex-col bg-[#FBF4EB] px-4 py-4 rounded-[10px]">
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Agent ID</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]"></h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Agent Type</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agentData?.agent.agentType}</h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Username</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agentData?.agent.userName}</h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Name</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agentData?.agent.firstName} {agentData?.agent.lastName}</h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Email</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agentData?.agent.email}</h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Phone</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agentData?.agent.phoneNumber}</h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Address</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agentData?.agent.address}</h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">City</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agentData?.agent.city}</h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">LGA</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agentData?.agent.lga}</h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">State</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agentData?.agent.state}</h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Referrer</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]"></h2>
                                    </div>
                                    <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">KYC</h2>
                                        <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agentData?.agent.kycComplete ? "Completed" : "Pending"}</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full xl:w-[49%] mt-[20px] xl:mt-0 xl:h-full">
                            {agentData?.subAgents.length < 1 ? "" : (
                                agentData?.subAgents.map((agent, index) => {
                                    return (
                                        <div key={index} className={`w-full min-h-[213px] gap-[7px] mt-[15px] flex flex-col`}>
                                            <div className="w-full rounded-[48px] h-[80px] lg:h-[61px] flex flex-col lg:flex-row justify-around items-center bg-[#F9F9F9] pl-[30px] pr-[13px] ">
                                                <h2 className="font-pushpennyBook text-[18px] font-[400] leading-[14px]">Sub-agent Information</h2>
                                            </div>
                                            <div className=" flex grow flex-col bg-[#FBF4EB] px-4 py-4 rounded-[10px]">
                                                <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                                    <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Agent ID</h2>
                                                    <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agent.id}</h2>
                                                </div>
                                                <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                                    <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Name</h2>
                                                    <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agent.firstName} {agent.lastName}</h2>
                                                </div>
                                                <div className="flex h-[24px] border-b-[1px] mt-2 justify-between border-white items-start">
                                                    <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">Phone</h2>
                                                    <h2 className="font-pushpennyBook text-[#6E7883] text-[14px] font-[400]">{agent.phoneNumber}</h2>
                                                </div>

                                            </div>
                                        </div>
                                    )
                                })
                            )}
                        </div>
                    </div>
                    <div className="flex-col w-full mt-[10px] min-h-[763px]">
                        <div className="w-full rounded-[48px] h-[80px] lg:h-[61px] flex flex-col mt-[20px] lg:flex-row justify-around items-center bg-[#F9F9F9] pl-[30px] pr-[13px] ">
                            <h2 className="font-pushpennyBook text-[18px] font-[400] leading-[14px]">KYC Details</h2>
                        </div>
                        <div className="flex w-full  flex-col mt-[10px] overflow-x-auto bg-[#FBF4EB] pl-[10px] py-2 rounded-[10px]">
                            <div className="w-[741px] lg:w-full h-fit">

                                <table className="table-fixed w-full">
                                    <thead>
                                        <tr className="">
                                            <th className="font-[400] text-[12px] text-start w-[83px] leading-[15.62px] font-pushpennyBook">KYC</th>
                                            <th className="font-[400] w-[85px] text-start  text-[12px] leading-[15.62px] font-pushpennyBook">DETAILS</th>
                                            <th className="font-[400]   w-[85px] text-start text-[12px] leading-[15.62px] font-pushpennyBook">UPLOADED ON</th>
                                            <th className="font-[400]   text-[12px] text-start w-[53px] leading-[15.62px] font-pushpennyBook">STATUS</th>
                                            <th className="font-[400] w-[190px] text-start text-[12px] leading-[15.62px] font-pushpennyBook">ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody className="mt-6 ">
                                        {kycs.map((item, index) => {
                                            return (
                                                <tr key={index} className="h-[50px]">
                                                    <td className="font-pushpennyBook  font-[400] text-[12px] leading-[18px] text-[#6E7883]">{item.name.toUpperCase()}</td>
                                                    <td className="font-pushpennyBook  w-[100px]  font-[400] text-[12px] leading-[14px] text-[#6E7883]">{agentData?.kyc[item.name] ? agentData?.kyc[item.name] : "n/a"}</td>
                                                    <td className="font-pushpennyBook  w-[100px]  font-[400] text-[12px] leading-[14px] text-[#6E7883]">{agentData?.kyc[item.name + "UploadedDate"] ? dateFormatter(agentData?.kyc[item.name + "UploadedDate"]) : "n/a"}</td>
                                                    <td className="font-pushpennyBook  w-[60px]  truncate  font-[400] text-[12px] leading-[14px] text-[#6E7883]">{agentData?.kyc[item.name + "KycStatus"] ? agentData?.kyc[item.name + "KycStatus"] : "n/a"}</td>

                                                    <td className="font-pushpennyBook flex items-start">
                                                        <div className="w-[49%] h-[36px]">
                                                            <UserButton disabled={agentData?.kyc[item.name + "KycStatus"] == "VERIFIED" || agentData?.kyc[item.name + "KycStatus"] == "PENDING_UPLOAD"} type="edit" text="Approve" onClick={() => { agentHandler(true, "action", { caution: approveCaution, action: "approve", endPoint: `${testEnv}v1/kyc/${agentData.kyc.id}/verify_${item.url}`, reason: true, onClick: patchApi, trigger: triggerReload }, data.id) }} />
                                                        </div>
                                                        <div className="w-[49%] h-[36px]">
                                                            <UserButton disabled={agentData?.kyc[item.name + "KycStatus"] == "VERIFIED" || agentData?.kyc[item.name + "KycStatus"] == "PENDING_UPLOAD"} type="view" text="Decline" onClick={() => { agentHandler(true, "action", { caution: declineCaution, action: "decline", endPoint: `${testEnv}v1/kyc/${agentData.kyc.id}/decline_${item.url}`, reason: false, onClick: patchApi, trigger: triggerReload }, data.id) }} />
                                                        </div>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                        {kycImages.map((item, index) => {
                                            return (
                                                <tr key={index} className="h-[50px]">
                                                    <td className="font-pushpennyBook  font-[400] text-[14px] leading-[18px] text-[#6E7883]">{item.name.toUpperCase()}</td>
                                                    <td className="font-pushpennyBook  w-[100px] font-[400] text-[14px] leading-[14px] text-[#6E7883]">
                                                        <UserButton type="image" text="view image" bg="bg-[black]" onClick={() => { agentHandler(true, "imageView", { image: agentData.kycselfieBase64Img}, data.id, agentData.kyc[item.name+"Base64Img"]) }} />
                                                    </td>
                                                    <td className="font-pushpennyBook  w-[100px]  font-[400] text-[14px] leading-[14px] text-[#6E7883]">{agentData?.kyc[item.name + "UploadedDate"] ? dateFormatter(agentData?.kyc[item.name + "UploadedDate"]) : "n/a"}</td>
                                                    <td className="font-pushpennyBook  w-[53px]  font-[400] text-[12px] truncate leading-[14px] text-[#6E7883]">{agentData?.kyc[item.name + "KycStatus"] ? agentData?.kyc[item.name + "KycStatus"] : "n/a"}</td>

                                                    <td className="font-pushpennyBook flex items-start">
                                                        <div className="w-[49%] h-[36px]">
                                                            <UserButton disabled={agentData?.kyc[item.name + "KycStatus"] == "VERIFIED" || agentData?.kyc[item.name + "KycStatus"] == "PENDING_UPLOAD"} type="edit" text="Approve" onClick={() => { agentHandler(true, "action", { caution: approveCaution, action: "approve", endPoint: `${testEnv}v1/kyc/${agentData.kyc.id}/verify_${item.url}`, reason: true, onClick: patchApi, trigger: triggerReload }, data.id) }} />
                                                        </div>
                                                        <div className="w-[49%] h-[36px]">
                                                            <UserButton disabled = {agentData?.kyc[item.name + "KycStatus"] == "VERIFIED" || agentData?.kyc[item.name + "KycStatus"] == "PENDING_UPLOAD"} type="view" text="Decline" onClick={() => { agentHandler(true, "action", { caution: declineCaution, action: "decline", endPoint: `${testEnv}v1/kyc/${agentData.kyc.id}/decline_${item.url}`, reason: false, onClick: patchApi, trigger: triggerReload }, data.id) }} />
                                                        </div>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div> */}
        </section>
    )
}