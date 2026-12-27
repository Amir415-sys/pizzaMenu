import { Link } from 'react-router-dom';

function LinkButton({ children, to }) {
  return (
    <Link
      to={to}
      className="inline-block rounded-full bg-yellow-400 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-stone-800 transition-colors duration-300 hover:bg-yellow-300 focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-2"
    >
      {children}
    </Link>
  );
}

export default LinkButton;
