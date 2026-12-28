import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6 pb-20 pt-32">
      <div className="max-w-xl rounded-[2rem] border border-[#100d0c]/12 bg-white p-8 text-center shadow-sm sm:p-12">
        <span className="inline-flex rounded-full bg-[#c8101a]/10 px-3 py-1 font-mono text-xs font-bold uppercase text-[#c8101a]">
          Error 404 · Ola fuera de serie
        </span>
        <h1 className="ravel-h mt-4 text-4xl sm:text-6xl">Página no encontrada.</h1>
        <p className="mt-4 text-base text-[#100d0c]/75">
          La guía o comparativa de surf que buscas no existe o fue movida. Puedes calcular el
          volumen de tu tabla o explorar todas nuestras categorías activas.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn text-base">
            Volver a MiSurf.top
          </Link>
          <Link href="/calculadora-volumen-tabla/" className="more">
            Calculadora de Volumen
          </Link>
        </div>
      </div>
    </section>
  );
}
