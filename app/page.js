import Image from "next/image";
import Faq from "./components/Faq/Faq";
import GetTouch from "./components/GetTouch/GetTouch";

export default function Home() {
  return (
    <div className="max-w-[1600px]   mx-auto">


      <Faq />
      <GetTouch />



    </div>
  );
}
