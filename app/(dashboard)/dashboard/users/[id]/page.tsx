//userdetails page
'use client';

import React from "react";
import { useParams } from "next/navigation";

export default function UserDetailsPage() {
    const params = useParams();

    console.log("User Details page rendered for user id:", params.id);

    return (
        <div>   
            <h1 className="text-green-500">USER DETAILS PAGE FOR USER ID: {params.id}</h1>
        </div>
    );
}