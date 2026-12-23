import { Link } from "react-router-dom";
import { Leaves } from "../components/Shapes";
export default function NotFound() {
  return (
    <section className="on-dark bg-brown text-white"><div className="wrap flex min-h-[70svh] flex-col items-start justify-center py-20"><Leaves className="w-40" /><h1 className="h1 mt-6">Nothing is growing here</h1><p className="lead mt-5 max-w-[36rem] text-blush">This page does not exist, or it has moved. Try one of these instead.</p><div className="mt-8 flex flex-wrap gap-3"><Link to="/" className="btn btn-orange">Go to the homepage</Link><Link to="/services" className="btn btn-line">See all services</Link><Link to="/contact" className="btn btn-line">Contact Us</Link></div></div></section>
  );
}
