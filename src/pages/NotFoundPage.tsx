import { Link } from 'react-router-dom';
import Seo from '@/components/seo/Seo';

export default function NotFoundPage() {
  return (
    <section className="section-pad bg-white">
      <Seo
        title="Page Not Found"
        description="The page you are looking for does not exist on Manai Support and Empowerment Foundation."
        noindex
      />
      <div className="container-site text-center">
        <p className="eyebrow justify-center">Page not found</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-primary-navy">
          This page has moved on.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ink-muted">
          The page you are looking for does not exist — but there is plenty more to explore.
        </p>
        <Link to="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </section>
  );
}
