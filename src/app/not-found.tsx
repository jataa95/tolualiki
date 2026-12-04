import Link from "next/link";

export default function NotFound() {
  return (
    <section className="notfound">
      <p className="eyebrow">404</p>
      <h1 className="h2">
        This wall is <em>empty.</em>
      </h1>
      <Link className="btn btn--ink" href="/#works">
        See the works
      </Link>
    </section>
  );
}
