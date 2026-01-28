// src/components/Header/Header.jsx
// src/layouts/SearchLayout.jsx
import Header from '../../../components/Layout/Home/Header';

const SearchLayout = ({ children }) => {
  return (
    <>
      <Header />  {/* Chỉ hiển thị ở trang Search */}
      <main>{children}</main>
    </>
  );
};
const ProductDetai= ({ children }) => {
  return (
    <>
      <Header /> 
      <main>{children}</main>
    </>
  );
};

const CategoryPage= ({ children }) => {
  return (
    <>
      <Header /> 
      <main>{children}</main>
    </>
  );
};
export default SearchLayout;

