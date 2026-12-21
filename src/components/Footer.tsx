import { personalIdentity } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-[#FAF9F7] py-10 md:py-12">
      <div className="mx-auto flex w-full items-center justify-center px-5 text-center sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <p className="font-mono text-xs text-[#71717A]">
          © {personalIdentity.name}
        </p>
      </div>
    </footer>
  );
}
