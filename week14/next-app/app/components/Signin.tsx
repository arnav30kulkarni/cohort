"use client"

import { useId, useState } from "react";

export function SignInComponent() {
    // Hooks go at the top level of a component, never inside an event handler
    const [clicks, setClicks] = useState(0);

    function handler() {
        const next = clicks + 1;
        setClicks(next);
        console.log("Button clicked", next);
    }

    return(
     <div className="flex flex-1 justify-center flex-col py-12">
        <div className="flex justify-center">
        <div className="w-full max-w-sm p-6 text-left bg-white border border-gray-200 rounded-lg shadow">
                <div>
                    <div className="px-10">
                        <div className="text-3xl font-extrabold">
                            Sign in
                        </div>
                    </div>
                    <div className="pt-2">
                        <LabelledInput label="Username" placeholder="harkirat@gmail.com" />
                        <LabelledInput label="Password" type={"password"} placeholder="123456" />
                        <button onClick= {handler} type="button" className="mt-8 w-full text-white bg-gray-800 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2">Sign in</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    )
}

interface LabelledInputType {
    label: string;
    placeholder: string;
    type?: string;
}

function LabelledInput({ label, placeholder, type }: LabelledInputType) {
    const id = useId();

    return <div>
        <label htmlFor={id} className="block mb-2 text-sm text-black font-semibold pt-4">{label}</label>
        <input type={type || "text"} id={id} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder={placeholder} required />
    </div>
}