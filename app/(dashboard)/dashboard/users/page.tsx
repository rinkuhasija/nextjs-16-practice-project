//analytics page

import Link from "next/link";
import React from "react";

export default function UsersPage() {

    console.log("Users page rendered");

    return (
        <div>
            <h1 className="text-2xl">DASHBOARD USERS </h1>

            <ul className=" mt-10">
                <li><Link href="/dashboard/users/1"> User 1 </Link>  </li>
                <li><Link href="/dashboard/users/2"> User 2 </Link>  </li>
                <li><Link href="/dashboard/users/3"> User 3 </Link>  </li>
                <li><Link href="/dashboard/users/4"> User 4 </Link>  </li>
            </ul>
        </div>
    );
}