"use client"

import { useState } from "react";

export function Button() {
    // Hooks go at the top level of a component, never inside an event handler
    const [clicks, setClicks] = useState(0);

    function handler() {
        const next = clicks + 1;
        setClicks(next);
        console.log("Button clicked", next);
    }

    return (
        <button onClick={handler} type="button" className="mt-8 w-full text-white bg-gray-800 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2">Sign in</button>
    );
}
