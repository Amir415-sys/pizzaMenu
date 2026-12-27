import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/helpers';
import { getCart, getTotalCartPrice } from './CartSlice';
import CartItem from './CartItem';
import EmptyCart from './EmptyCart';
import Button from '../../ui/Button';

function Cart() {
  const cart = useSelector(getCart);
  const totalCartPrice = useSelector(getTotalCartPrice);

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="px-4 py-6 pb-24">
      <Link to="/menu" className="text-sm text-blue-500 hover:underline">
        &larr; Back to menu
      </Link>

      <h2 className="mt-7 text-xl font-semibold">Your cart</h2>

      <ul className="mt-6 divide-y divide-stone-200 border-b border-t border-stone-200">
        {cart.map((item) => (
          <CartItem item={item} key={item.pizzaId} />
        ))}
      </ul>

      <div className="mt-4 space-y-2 bg-stone-200 px-6 py-5">
        <p className="text-sm font-medium text-stone-600">
          Total (incl. taxes)
        </p>
        <p className="text-lg font-bold">{formatCurrency(totalCartPrice)}</p>
      </div>

      <div className="mt-6 flex items-center justify-end gap-4">
        <Button to="/order/new" type="primary">
          Order pizzas
        </Button>
        <Button type="secondary">Clear cart</Button>
      </div>
    </div>
  );
}

export default Cart;
