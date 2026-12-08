import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-zinc-200 bg-white">
      <div className="mx-auto flex min-h-16 w-full items-center px-6 sm:px-10 lg:px-16 xl:px-20">
        <a className="mr-6 shrink-0 sm:mr-10" href="/" aria-label="Ir al inicio">
          <Image
            src="/favicon.png"
            alt=""
            width={48}
            height={48}
            className="h-10 w-10 rounded-full border border-zinc-200 object-contain sm:h-12 sm:w-12"
          />
        </a>

        <ul className="flex flex-1 items-center justify-evenly gap-2 sm:gap-4">
          <li><a className="text-xs font-medium text-zinc-800 transition-colors hover:text-red-500 sm:text-sm lg:text-base" href="/">Inicio</a></li>
          <li><a className="text-xs font-medium text-zinc-800 transition-colors hover:text-red-500 sm:text-sm lg:text-base" href="/servicios">Servicios</a></li>
          <li><a className="text-xs font-medium text-zinc-800 transition-colors hover:text-red-500 sm:text-sm lg:text-base" href="/sobre-nosotros">Sobre Nosotros</a></li>
          <li><a className="text-xs font-medium text-zinc-800 transition-colors hover:text-red-500 sm:text-sm lg:text-base" href="/contacto">Contacto</a></li>
        </ul>
      </div>
    </nav>
  );
}