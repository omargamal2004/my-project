import FRONT from "./components/FRONT";
import Github from "./components/Github";
import H1 from "./components/H1";
import ImgAPP from "./components/ImgAPP";
import INSTA from "./components/INSTA";
import LINKK from "./components/LINKK";
import P1 from "./components/P1";
import P2 from "./components/P2";
import TWITTER from "./components/TWITTER";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center w-screen h-screen bg-black">
      <div  className="bg-[#1f1f1f] rounded-xl p-8 w-[350px] text-center">
      <ImgAPP className="w-[80px] h-[80px] rounded-full mb-4 mx-auto"
       src="/avatar-jessica.jpeg" alt="avatar-jessica" />

      <H1 className="text-white text-xl font-bold lowercase mb-1 " txt="Jessica Randall" />
      <P1 className="text-lime-400 lowercase mb-4" txt="London, United Kingdom" />
      <P2  className="text-white text-sm mb-6" txt="Front-end developer and avid reader." />
      <div className="flex flex-col items-center mt-[10px] gap-[5px]">
        <Github className="bg-[#333] text-white p-[5px] w-[99%] block hover:bg-[#444] transition-all duration-300  " txt="GitHub" />
        <LINKK className="bg-[#333] text-white p-[5px] w-[99%] block hover:bg-[#444] transition-all duration-300  " txt="Linkedin" />
        <FRONT className="bg-[#333] text-white p-[5px] w-[99%] block hover:bg-[#444] transition-all duration-300" txt="Frontend Mentor" />
        <TWITTER className="bg-[#333] text-white p-[5px] w-[99%] block hover:bg-[#444] transition-all duration-300" txt="Twitter" />
        <INSTA className="bg-[#333] text-white p-[5px] w-[99%] block block hover:bg-[#444] transition-all duration-300" txt="Instagram" />
      </div>
      </div>
   
    </main>
  );
}
