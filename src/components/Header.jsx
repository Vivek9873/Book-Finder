import noImageLogo from "../assets/BfLogo.png";
function Header() {
  return (
    <header className="text-center my-8 ">
      <h1 className="text-3xl font-bold flex justify-center items-center gap-2">
        <img
          className="w-15 h-15 rounded-lg shadow-lg"
          src={noImageLogo}
          alt="BF logo"
        />{" "}
        Book Finder
      </h1>
      <p className="text-black text-lg mt-2">
        Search for books by title using OpenLibrary API
      </p>
    </header>
  );
}

export default Header;
