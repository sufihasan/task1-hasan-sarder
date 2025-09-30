
import React from 'react'

export default function Faq() {
    const faqs = [
        {
            question: "Do plumbers deal with heating?",
            answer:
                "Some of our local plumbers are also gas registered and experienced working on heating systems, bathrooms and kitchens.",
        },
        {
            question: "Do you charge a call out fee?",
            answer:
                "Click on Forgot Password on the login page and follow the instructions sent to your email.",
        },
        {
            question: "How quickly can your company send out an engineer?",
            answer:
                "Go to My Account settings and select Edit Profile to make changes.",
        },
        {
            question: "What should I do if I get a water leak?",
            answer:
                "Yes, go to account settings and click Delete Account. Make sure to confirm the action.",
        },
    ];
    return (
        <div>
            <h1 className="md:text-[32px] md:leading-10  lg:text-5xl text-center font-bold mt-8 lg:mt-[120px]">Frequently asked questions</h1>
            <div className="w-[358px] md:w-[688px] lg:w-[920px] mx-auto md:mt-10 lg:mt-[120px] ">


                <div className=" w-full join join-vertical    bg-base-100">

                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="collapse collapse-arrow join-item border border-base-300 
                       border-x-0  first:border-t-0 last:border-b-0"
                        >
                            <input type="radio" name="faq" defaultChecked={index === 0} />
                            <div className="collapse-title font-semibold md:text-xl lg:text-[28px]">
                                {faq.question}
                            </div>
                            <div className="collapse-content md:text-[14px] lg:text-[18px] font-normal">
                                {faq.answer}
                            </div>
                        </div>
                    ))}

                </div>



            </div>
        </div>
    )
}
