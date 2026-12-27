import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getTotalQuantity, getTotalCartPrice } from './CartSlice';
import { formatCurrency } from '../../utils/helpers';

function CartOverview() {
  const totalQuantity = useSelector(getTotalQuantity);
  const totalPrice = useSelector(getTotalCartPrice);

  console.log('OVERVIEW:', { totalQuantity, totalPrice });

  if (!totalQuantity) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 flex items-center justify-between bg-stone-800 px-4 py-4 text-sm uppercase text-stone-200 sm:px-6 md:text-base">
      <p className="space-x-4 font-semibold text-stone-300 sm:space-x-6">
        <span>{totalQuantity} pizzas</span>
        <span>{formatCurrency(totalPrice)}</span>
      </p>
      <Link
        to="/cart"
        className="font-semibold text-yellow-400 hover:underline"
      >
        Open cart &rarr;
      </Link>
    </div>
  );
}

export default CartOverview;
