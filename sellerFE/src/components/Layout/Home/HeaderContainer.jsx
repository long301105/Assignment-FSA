// src/components/Header/Header.jsx
// src/layouts/SearchLayout.jsx
import Header from '../../../components/Layout/Home/Header';
import Footer from '../../../components/Layout/Home/Footer'

const SearchLayout = ({ children, onOpenCart, cart }) => {
  return (
    <>
      <Header onOpenCart={onOpenCart} cart={cart} />
      <main>{children}</main>
    </>
  );
};

export default SearchLayout;

