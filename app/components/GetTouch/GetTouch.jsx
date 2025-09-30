import React from 'react'
import { FaArrowRight } from "react-icons/fa";

export default function GetTouch() {
    return (
        <div className='w-[358px] md:w-[688px] lg:w-[1360px]
         h-[236px] md:h-[278px] lg:h-[404px]  mx-auto mt-20 pt-4 md:pt-10 lg:pt-20 
         rounded-3xl bg-[#0058FF]'>
            <h1 className='text-center text-[24px] md:text-[32px] lg:text-[58px]
             font-bold text-white leading-10'>Get In Touch</h1>
            <p className='w-[326px] md:w-[608px] lg:w-[1000px] mx-auto text-center text-[14px]
             md:text-[18px] my-4 md:my-6 lg:my-8 text-white leading-5 lg:leading-[30px]'>
                Contact us now to enquire our plumbing services, whether you have a commercial project that
                requires support, or a domestic plumbing task that needs the attention of a trusted
                professional.</p>
            <button className='bg-white text-[#0058FF] rounded-[8px]
             mx-auto  border font-bold px-6 py-[10px] flex items-center gap-2'>
                Book a Professional Plumber <FaArrowRight /></button>
        </div>
    )
}
