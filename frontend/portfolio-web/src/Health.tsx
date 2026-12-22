import { useState, useEffect } from "react";

interface HealthResponse {
    status: string;
}


export function Health() {

    const [items, setItems] = useState<HealthResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        fetch('http://localhost:8080/api/health')
            .then((response) => {
                if (!response.ok){
                    throw new Error("Network response not ok!");
                }
                return response.json();
            })
            .then((data) => setItems(data))
            .catch((error) => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <h1>Fetching Health...</h1>
    if (error) return <h1>Error: {error}</h1>

    return(
        <>
            <h1>Health Response</h1>
            <h2>Status: {items?.status || "Unknown"} </h2>
        </>
    )

}