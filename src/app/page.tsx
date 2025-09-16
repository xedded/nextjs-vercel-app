import Image from "next/image";
import SignInButton from "@/components/auth/signin-button";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />

        <div className="text-center sm:text-left">
          <h1 className="text-4xl font-bold mb-4">
            Välkommen till Next.js Vercel App
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            En Next.js applikation med databas och inloggningsfunktionalitet
          </p>
        </div>

        <div className="w-full max-w-md">
          <SignInButton />
        </div>

        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2 tracking-[-.01em]">
            Logga in med Google eller GitHub ovan
          </li>
          <li className="tracking-[-.01em]">
            Data sparas säkert i PostgreSQL-databas
          </li>
        </ol>
      </main>

      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Lär dig Next.js
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/vercel.svg"
            alt="Vercel icon"
            width={16}
            height={16}
          />
          Hosted on Vercel
        </a>
      </footer>
    </div>
  );
}
