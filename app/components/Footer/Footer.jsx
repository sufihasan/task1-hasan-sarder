import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { CiLocationOn } from "react-icons/ci";
import { MdOutlineLocalPostOffice } from "react-icons/md";
import { BiPhoneCall } from "react-icons/bi";
const Footer = () => {
    return (
        <div className='w-[358px] md:w-[688px] lg:w-[1360px] mx-auto mt-20 '>

            <div className='flex flex-col lg:flex-row md:gap-10 lg:gap-[120px]'>

                <div className='md:w-[260px] h-full'>
                    <h1 className='text-bold text-[32px] font-bold'>Business Logo</h1>
                    <div className='flex gap-4 items-center mt-7'>
                        <FaFacebook size={20} />
                        <FaLinkedinIn size={20} />
                        <FaTwitter size={20} />
                        <FaInstagram size={20} />

                    </div>

                </div>

                {/* our service */}
                <div className='md:w-[430px] h-full  flex flex-col md:flex-row gap-8 md:gap-20 mt-8 md:mt-0'>
                    <div className='w-[88px]'>
                        <h3 className='text-[14px] font-semibold'>Our Service</h3>
                        <div className='mt-6 space-y-2'>
                            <p>Plumbing</p>
                            <p>Drainage</p>
                            <p>Bathrooms</p>
                            <p>Commercial</p>
                        </div>
                    </div>

                    {/* usefull link */}
                    <div className='md:w-[259px]'>
                        <h3 className='text-[14px] font-semibold'>Useful Links</h3>
                        <div className='flex  mt-6 gap-4 md:gap-12'>
                            <div className='w-[171px] md:w-auto'>
                                <ul className='space-y-2'>
                                    <li>Contact Us</li>
                                    <li>Updates</li>
                                    <li>About Us</li>
                                    <li>Rates</li>
                                </ul>
                            </div>
                            <div className='w-[171px] md:w-auto'>
                                <ul className='space-y-2'>
                                    <li>Customer Services</li>
                                    <li>Updates</li>
                                    <li>Locations</li>
                                    <li>Sitemap</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* our services links */}
                <div className='md:w-[430px] h-full mt-8 md:mt-0'>
                    <h3 className='text-[14px] font-semibold'>Our Service</h3>
                    <div className='mt-6 space-y-5'>
                        <p className='flex items-center gap-3'><CiLocationOn size={20} /> 1 Sail Street, London, SE11 6NQ</p>
                        <p className='flex items-center gap-3'><MdOutlineLocalPostOffice size={20} /> enquiries@PlumbingPros.com</p>
                        <p className='flex items-center gap-3'><BiPhoneCall size={20} /> 020 4527 6474</p>
                    </div>
                </div>

            </div>

            {/* all right reserved */}
            <div className='flex flex-col md:flex-row items-center md:justify-between md:mt-10  lg:mt-20
              text-[#2A2F32]/50 my-8 md:mb-[60px]'>
                <h1>© Plumbing Pros. All Rights Reserved</h1>
                <h1 className='mt-2 md:mt-0'>Website by IH Adventure And Creative</h1>
            </div>
        </div>
    );
};

export default Footer;