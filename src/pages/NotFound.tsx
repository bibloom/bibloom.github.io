import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section><div className="wrap flex min-h-[70svh] flex-col items-start justify-center py-20"><h1 className="h1">Nothing is growing here</h1><p className="lead mt-5 max-w-[36rem] text-soft">This page does not exist, or it has moved. Try one of these instead.</p><div className="mt-8 flex flex-wrap gap-3"><Link to="/" className="btn btn-orange">Go to the homepage</Link><Link to="/services" className="btn btn-line">See all services</Link><Link to="/contact" className="btn btn-line">Contact Me</Link></div></div></section>
  );
}
