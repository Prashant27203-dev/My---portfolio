import Image from "next/image";
import { playfair } from "./layout";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f4ec] text-neutral-900 px-6 py-14">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between gap-12 items-start">

          {/* Left Content */}
          <div className="flex-1">

           <div className="space-y-2">
  <h1
    className={`${playfair.className} text-3xl md:text-3xl  font-semibold leading-tight`}
  >
    Hey, I’m Prashant 😊
  </h1>

  <p
    className={`${playfair.className} text-2xl md:text-1xl text-neutral-800 leading-snug`}
  >
    Engineering Security, Network & System Architecture 
  </p>
</div>

            {/* Links */}
            <div className="mt-5 flex flex-wrap gap-4 text-base text-blue-700">
              <a href="prashantofficial1123@gmail.com" className="hover:underline">
                Email
              </a>
              <span>•</span>
              <a href="https://drive.google.com/file/d/1M-7sx51O4cQS0RI8umpA6AlKUqVz2Q_P/view?usp=sharing" className="hover:underline">
                CV
              </a>
              <span>•</span>
              <a href="www.linkedin.com/in/prashant-675620215" className="hover:underline">
                LinkedIn
              </a>
              <span>•</span>
              <a href="https://github.com/Prashant27203-dev" className="hover:underline">
                GitHub
              </a>
            </div>

            {/* Intro */}
            <div className="mt-10 space-y-6 text-[19px] leading-9 text-neutral-800 max-w-2xl">
              <p>
               I am a software developer passionate about infrastructure security, scalable backend architecture, and intelligent product development.
              </p>

              <p>
                My current focus is developing intelligent cyber defense systems by combining scalable product engineering, backend infrastructure, and AI-driven security capabilities.
              </p>
            </div>
          </div>

          {/* Image */}
          <div>
            <Image
              src="/profile.jpg"
              alt="Prashant"
              width={210}
              height={240}
              className="object-cover rounded-md shadow-sm"
            />
          </div>
        </header>

        {/* Divider */}
        <hr className="my-14 border-neutral-400/50" />


       {/* Experience */}
        <section className="mb-16">
          <h2 className="text-3xl font-medium mb-7 text-neutral-900">
            Experience
          </h2>

          <div className="space-y-8">

            <div>
              <h3 className="text-xl font-medium">Associate Software Engineer</h3>
              <p className="text-neutral-700">
                PriceWaterHoueCoopers- AC India
              </p>
              <p className="text-neutral-500 text-sm">
                August 2025 — Present
              </p>
            </div>

            <div>
              <h3 className="text-xl font-medium">Software Engineer Intern</h3>
              <p className="text-neutral-700">
                 PriceWaterHoueCoopers- AC India
              </p>
              <p className="text-neutral-500 text-sm">
                February 2025 - August 2025
              </p>
            </div>

          </div>
        </section>

        {/* Projects */}
        <section className="mb-16">
          <h2 className="text-3xl font-medium mb-7 text-neutral-900">
            Projects
          </h2>

          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-medium">8085 Assembly Compiler</h3>
              <p className="mt-2 text-neutral-700 leading-8">
               Built a custom compiler that translates 8085 Assembly to machine language for ARM machines.
              </p>
              <a href="https://github.com/Prashant27203/8085-microprocessor-simulator" className="text-blue-700 hover:underline text-sm mt-2 inline-block">
                GitHub
              </a>
            </div>

            <div>
              <h3 className="text-xl font-medium">DigitScribe– Handwriting Recognition</h3>
              <p className="mt-2 text-neutral-700 leading-8">
               Built a handwritten digit recognition system with real-time text using Artificial Neural Network.
              </p>
              <a href="https://github.com/Prashant27203/Hand-Written-Digit-Recognition" className="text-blue-700 hover:underline text-sm mt-2 inline-block">
                GitHub
              </a>
            </div>

            <div>
              <h3 className="text-xl font-medium">Voice Fix– Real-Time Voice Translator</h3>
              <p className="mt-2 text-neutral-700 leading-8">
                Implemented real-time speech-to-speech translation using generative models with audio playback support.
              </p>
              <a href="" className="text-blue-700 hover:underline text-sm mt-2 inline-block">
                GitHub
              </a>
            </div>

          </div>
        </section>

       

        {/* Footer */}
        <footer className="pt-8 border-t border-neutral-200 text-sm text-neutral-500">
          © Prashant Singh · 
        </footer>

      </div>
    </main>
  );
}