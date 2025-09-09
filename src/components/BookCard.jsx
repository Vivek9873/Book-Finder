import noImageLogo from "../assets/BfLogo.png";
function BookCard({ book }) {
  return (
    <div className="bg-black rounded-lg shadow-xl p-4 flex flex-col">
      <img
        src={
          book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
            : noImageLogo
        }
        alt={book.title}
        className="w-full h-48 object-cover mb-4 rounded"
      />

      <h2 className="text-white font-semibold text-lg">{book.title}</h2>
      <p className="text-sm text-white">
        Author: {book.author_name ? book.author_name.join(", ") : "Unknown"}
      </p>
      <p className="text-sm text-white">
        First Published: {book.first_publish_year || "N/A"}
      </p>
    </div>
  );
}

export default BookCard;
