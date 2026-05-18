import personalLogo from "../assets/personal-logo.png";

function Footer() {
  return (
    <footer
      className="
        w-full
        mt-20
        py-6
        px-4
        border-t
        border-zinc-800
        bg-black/30
        backdrop-blur-sm
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          flex
          flex-col
          sm:flex-row
          items-center
          justify-center
          gap-4
        "
      >
        <img
          src={personalLogo}
          alt="Personal Logo"
          className="
            w-12
            h-12
            object-contain
            opacity-90
          "
        />

        <p
          className="
            text-zinc-400
            text-sm
            font-medium
          "
        >
          Made with React & Tailwind by{" "}
          <span className="text-lime-400">Javier Francés</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
