"use client";
import Link from "next/link";

const Button = ({ name }: { name: string }) => {
  return (
    <Link
      href={"/user/" + name}
      className="px-6 py-3 text-black bg-zinc-100 border-[4px] border-purple-800 
                 font-black text-sm uppercase tracking-tight
                 shadow-[6px_6px_0px_0px_rgba(107,33,168,1)] 
                 hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] 
                 transition-all inline-block mx-2 my-2"
    >
      Curate with {name}
    </Link>
  );
};

export default Button;
