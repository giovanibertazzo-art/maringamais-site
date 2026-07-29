"use client";

import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="
        fixed
        top-0
        z-50
        w-full
        border-b
        bg-white/80
        backdrop-blur-xl
      "
    >
      <div className="
        mx-auto
        flex
        max-w-7xl
        items-center
        justify-between
        px-6
        py-4
      ">

        <div className="flex items-center gap-2">
          <div className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-[#0066FF]
            text-white
            font-bold
          ">
            M+
          </div>

          <span className="text-xl font-bold">
            Maringá+
          </span>
        </div>


        <div className="hidden md:flex items-center gap-8">

          <a href="#" className="text-sm text-slate-600 hover:text-black">
            Início
          </a>

          <a href="#recursos" className="text-sm text-slate-600 hover:text-black">
            Recursos
          </a>

          <a href="#sobre" className="text-sm text-slate-600 hover:text-black">
            Sobre
          </a>

          <a href="#faq" className="text-sm text-slate-600 hover:text-black">
            FAQ
          </a>

          <a href="/contato" className="text-sm text-slate-600 hover:text-black">
            Contato
          </a>

          <Button className="rounded-full bg-[#0066FF]">
            Baixar aplicativo
          </Button>

        </div>


        <button className="md:hidden">
          <Menu />
        </button>


      </div>
    </motion.nav>
  );
}