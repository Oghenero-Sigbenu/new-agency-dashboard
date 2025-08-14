import { NextRequest, NextResponse } from "next/server";
import axios from "axios";


export async function POST(request: NextRequest) {
    const {username, password} = await request.json() 
    try {
        let login = await axios.post(`${process.env.BASE_URL}/v1/auth/login`, {username: username, password: password})
        // console.log("env: ", process.env.DEV_LOGIN_API)
        
        return NextResponse.json(login.data)
        
    } catch (error: any) {
        // console.log(error)
        return NextResponse.json(
            error.response.data ,
        );
    }
}
