import { cn } from "@/lib/utils";
import React from "react";

export const AmazonIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className={cn("text-black", props.className)}
        {...props}
    >
        <path d="M15.24,18.39a1.5,1.5,0,0,1-.83-2.82l2-1.46a1,1,0,1,1,1.13,1.64l-2,1.46A1.47,1.47,0,0,1,15.24,18.39Z" />
        <path d="M9,18.5H9a1,1,0,0,1-1-1v-4l-3,2.5V11L8.38,8.5h2.2L13,12.63V8.5h2.5V15.7a3.5,3.5,0,0,1-3.5,3.5,2.5,2.5,0,0,1-1-0.19,1,1,0,1,1,.38-1.94,0.52,0.52,0,0,0,.12,0,1.5,1.5,0,0,0,1.5-1.5V15.5H11V13.83L8.5,11.5H6.5v4A1,1,0,0,1,5.5,16.5h-2a1,1,0,0,1,0-2h1V12.7L2,14.5v3A1.5,1.5,0,0,0,3.5,19H9A1,1,0,0,1,9,18.5Z" />
        <path d="M22,12.5a1,1,0,0,1-1-1,7.47,7.47,0,0,0-7.5-7.5,1,1,0,1,1,0-2A9.47,9.47,0,0,1,22,11.5,1,1,0,0,1,22,12.5Z" />
    </svg>
);


export const FlipkartIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 100 100" 
        fill="none" 
        className={cn("text-blue-500", props.className)}
        {...props}
    >
        <path fill="#FDB913" d="M36 64H21a1 1 0 0 1-1-1V37a1 1 0 0 1 1-1h15l10-10h-25a5 5 0 0 0-5 5v28a5 5 0 0 0 5 5h25L36 64Z"/>
        <path fill="#2874F0" d="m79 36-15 15h15l1-1v-28a5 5 0 0 0-5-5H49l10 10h19a1 1 0 0 1 1 1v1Z"/>
        <rect width="10" height="44" x="45" y="28" fill="#2874F0" rx="1"/>
    </svg>
);
