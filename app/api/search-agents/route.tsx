import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    const token = request.headers.get('Authorization')
    const { page, pattern } = await request.json()
    // console.log("fetching agents: ", token +" : "+page)
    try {
        const response = await fetch(`${process.env.BASE_URL}v1/agent/search/all?pattern=${pattern}&pageNo=${page}&pageSize=50`, {
            headers: {
                "Authorization": `Bearer ${token}`,
            },
            cache: 'no-store'
        },
        )

        if (!response.ok) {
            throw new Error(`Failed to fetch agents: ${response.statusText}`);
        }

        const agents = await response.json();

        return NextResponse.json(
            { agents },
            {
                headers: {
                    "Cache-Control": "no-store" // Add this header to disable caching of the response
                }
            }
        );

    } catch (error: any) {
        return NextResponse.json(
            { error: `Internal Server Error: ${error.message}` },
            { 
                status: 500,
                headers: {
                    "Cache-Control": "no-store" // Ensure errors also disable caching
                }
            }
        );
    }
}
