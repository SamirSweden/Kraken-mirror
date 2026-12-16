export async function POST(request: Request){
    try {
        const body = await request.json();

        const response = await fetch("/api/register",{
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body),
            cache:'no-store'
        })

        const data = await response.json();

        return Response.json({
            status: response.status
        })

    }catch {
        return Response.json(
            {error: "service unavailable"},
            {status: 500}
        )
    }
}