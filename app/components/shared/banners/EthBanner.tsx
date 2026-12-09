
import Image from "next/image";

const ethImg =
  "https://ethereum.org/_next/image/?url=%2F_next%2Fstatic%2Fmedia%2Fdevelopers-hub-hero-portrait.2vb6zbxyzp7ap.png&w=640&q=75&dpl=771c905f93c4eb21ff712bdeae3107736bbc7eb8bcfe16ea70a49cf6e0dfc517366231383466353762366231646631333135623663303438";

export default function EthBanner() {
  return (
    <section className="w-full px-4 py-5 sm:px-6 lg:px-8">

      <div className="relative mx-auto flex w-full max-w-6xl min-h-[200px] overflow-hidden rounded-2xl bg-[#111]">

        <div className="relative z-10 flex w-full flex-col justify-center p-6 sm:w-3/5 sm:p-10">

          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
            Ethereum Ecosystem
          </span>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Build on Ethereum.
          </h1>

          <p className="mt-3 max-w-md text-sm leading-6 text-gray-300 sm:text-base">
            Discover the world of decentralized applications,
            smart contracts and Web3 technology.
          </p>

          <div className="mt-5">
            <a
              href="https://ethereum.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-purple-600"
            >
              Explore Ethereum
            </a>
          </div>

        </div>

        <div className="absolute right-0 top-0 h-full w-[45%] sm:relative sm:w-2/5">

          <Image
            src={ethImg}
            alt="Ethereum developers hub"
            fill
            sizes="(max-width: 640px) 45vw, 40vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-linear-to-r from-[#17152e] via-[#17152e]/20 to-transparent" />

        </div>

      </div>
    </section>
  );
}
