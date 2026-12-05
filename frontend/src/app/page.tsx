import Image from "next/image";
import  navbar from "./navbar";
import  footer from "./footer";

export default function Home() {
  return (
    <>
      {navbar()}

      // Hero with promos start
      // Hero with promos end

      // about section start
      // about section end

      // services section start
      // services section end

      // contact section start
      // contact section end


      <h1 className="text-4xl font-bold text-red-500">Fisiorol</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Bienvenido a Fisiorol, tu plataforma de fisioterapia en línea. Aquí puedes encontrar recursos, ejercicios y consejos para mejorar tu bienestar físico.
      </p>

      
      {footer()}
    </>
   
  );
}
