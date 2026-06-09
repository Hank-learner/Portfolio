export default function Footer() {
  return (
    <footer
      className="
      border-t
      border-violet-500/20
      py-10
      "
    >
      <div className="container-custom">
        <div
          className="
          flex
          flex-col
          gap-3

          md:flex-row
          md:justify-between
          "
        >
          <p>
            © 2026 Jerry John
          </p>

          <p>
            Engineer • Consultant • MBA
          </p>
        </div>
      </div>
    </footer>
  );
}