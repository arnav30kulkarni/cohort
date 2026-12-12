import React from "react";

export default function({ children }:{
    children:React.ReactNode
}){
    return(
        <div className="border-b text-center">
            get 20% off for 3 days! join now!
            {children}
        </div>
    )
}