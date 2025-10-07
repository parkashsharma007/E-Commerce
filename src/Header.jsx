import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { LazyLoadImage } from 'react-lazy-load-image-component'
import UseTheme from './UseTheme';

const Header = () => {
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('');
  const [cart, setCart] = useState([]);
  const [cartd, setCartd] = useState(false);
  const [changecolor, setChangecolor] = useState()
  const [categoryFilter, setCategoryFilter] = useState('');
  const { theme, toggle } = UseTheme('')

  const handleSearch = (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    apifetch();
  }, []);

  const apifetch = async () => {
    const result = await axios('https://dummyjson.com/products');
    setData(result.data.products || []);
    setLoading(false);
  };

  const sorteddata = () => {
    let sorted = [...data];


    if (categoryFilter) {
      if (categoryFilter === 'electronics') {
        sorted = sorted.filter(
          (item) =>
            item.category.toLowerCase() === 'smartphones' ||
            item.category.toLowerCase() === 'laptops'
        );
      } else {
        sorted = sorted.filter(
          (item) => item.category.toLowerCase() === categoryFilter.toLowerCase()
        );
      }
    }


    if (sort === 'low') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === 'high') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sort === 'A') {
      sorted.sort((a, b) => a.category.localeCompare(b.category));
    } else if (sort === 'z') {
      sorted.sort((a, b) => b.category.localeCompare(a.category));
    }


    const q = search.trim().toLowerCase();
    if (!q) return sorted;

    return sorted.filter((item) => {
      const title = (item.title || '').toLowerCase();
      const category = (item.category || '').toLowerCase();
      const description = (item.description || '').toLowerCase();
      return title.includes(q) || category.includes(q) || description.includes(q);
    });
  };

  const toggleCart = (item) => {
    if (cart.find((c) => c.id === item.id)) {
      setCart(cart.filter((c) => c.id !== item.id));
    } else {
      setCart([...cart, item]);
    }
  };

  const addcart = () => {
    setCartd(!cartd);
  };

  useEffect(() => {
    setChangecolor(theme)
  }, [theme])



  return (
    <div className={changecolor === "black" ? "bg-black text-black" : "bg-white text-black"}>

      <div className={changecolor === "black" ? 'ml-70 mt-19 bg-black text-white' : 'ml-70 mt-20 '}>
        <button onClick={() => setSort('high')} className="bg-gray-500 border-2xl">
          High to Low Price
        </button>
        <button onClick={() => setSort('low')} className="ml-5 bg-gray-500 border-2xl">
          Low to High Price
        </button>
        <button onClick={() => setSort('A')} className="ml-5 bg-gray-500 border-2xl">
          A to Z
        </button>
        <button onClick={() => setSort('z')} className="ml-5 bg-gray-500 border-2xl">
          Z to A
        </button>
        <button onClick={() => toggle()} className='ml-3 bg-gray-500 border-2xl'>
          {/* {changecolor==="lite"?"black":"white"} */}Change Theme
        </button>

      </div>
      <header className={changecolor === 'black' ? "bg-black text-white p-2 fixed top-0 w-full z-10 " : "bg-gray-500 p-2 fixed top-0 w-full z-10"}>
        <div className={changecolor === 'black' ? "flex items-center justify-between  bg-black text-white" : "flex items-center justify-between"}>
          <div className={changecolor === 'black' ? "flex items-center bg-black text-white" : "flex items-center"}>
            <img
              src="https://t3.ftcdn.net/jpg/02/41/39/06/360_F_241390620_hihddCG15N7I8HyPWUiv1eUH85D2SN9z.jpg"
              alt="Logo"
              className="h-15 ml-3 rounded "
            />
          </div>

          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="What Are You Search..."
              className="px-25 p-2 border"
            />
            <button type="submit" className="bg-white text-blue-600 px-4 py-2 rounded">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhZNkNv4VedrdT3LAjb_0LDnDTv2ozDRL1Gw&s"
                alt=""
                className="h-4"
              />
            </button>
          </form>

          <nav className={changecolor === "black" ? "text-white space-x-4 mr-18 bg-black " : "text-white space-x-4 mr-18"}>
            <Link to={"/login"} className="hover:text-gray-200 hover:underline">
              Login
            </Link>

            <Link to="/signup" className="hover:text-gray-200 hover:underline">
              Signup
            </Link>


            <button onClick={() => addcart()} className="hover:text-gray-200 ml-4 hover:underline">
              Cart :- {cart.length}
            </button>
          </nav>
        </div>
      </header>

      <div>
        <aside className={changecolor === "black" ? "h-127 w-50 p-4 fixed left-0 top-16 h-screen w-64 bg-black text-white" : "h-127 w-50 bg-gray-800 text-white p-4 fixed left-0 top-16 h-screen w-64"}>
          <h2 className="text-xl font-bold mb-4">Categories</h2>
          <ul className="space-y-3">
            <li
              onClick={() => setCategoryFilter('electronics')}
              className="hover:bg-gray-700 p-2 rounded cursor-pointer"
            >
              Electronics
            </li>
            <li
              onClick={() => setCategoryFilter('fragrances')}
              className="hover:bg-gray-700 p-2 rounded cursor-pointer"
            >
              Fragrances
            </li>
            <li
              onClick={() => setCategoryFilter('furniture')}
              className="hover:bg-gray-700 p-2 rounded cursor-pointer"
            >
              Furniture
            </li>
            <li
              onClick={() => setCategoryFilter('skincare')}
              className="hover:bg-gray-700 p-2 rounded cursor-pointer"
            >
              Skincare
            </li>
            <li
              onClick={() => setCategoryFilter('mens-shirts')}
              className="hover:bg-gray-700 p-2 rounded cursor-pointer"
            >
              motorcycle
            </li>
            <li
              onClick={() => setCategoryFilter('')}
              className="hover:bg-gray-700 p-2 rounded cursor-pointer"
            >
              All
            </li>
          </ul>
        </aside>

        <main className={changecolor === "black" ? "ml-70 mt-5 bg-black text-white" : "ml-70 mt-5"} >
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <img src="https://i.gifer.com/7plQ.gif" alt="Loading..." className="h-20 w-20" />
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {cartd
                ? cart.map((item) => (
                  <div key={item.id} className="border rounded shadow-md p-3 w-70">


                    <h3 className="text-lg font-medium mt-4">{item.title}</h3>
                    <p className="text-gray-600">${item.price}</p>
                    <p className="text-gray-600">{item.category}</p>
                    <button
                      onClick={() => toggleCart(item)}
                      className={`mt-2 w-full py-2 rounded ${cart.find((c) => c.id === item.id)
                          ? 'bg-red-500 text-white'
                          : 'bg-green-600 text-white'
                        }`}
                    >

                      {cart.find((c) => c.id === item.id)
                        ? 'Remove from Cart'
                        : 'Add to Cart'}
                    </button>
                  </div>
                ))
                : sorteddata().map((item) => (
                  <div key={item.id} className="border rounded shadow-md p-3 w-70">
                    <LazyLoadImage
                      src={item.images[0]}
                    />

                    <h3 className="text-lg font-medium mt-4">{item.title}</h3>
                    <p className="text-gray-600">${item.price}</p>
                    <p className="text-gray-600">{item.category}</p>


                    <button

                      onClick={() => toggleCart(item)}
                      className={`mt-2 w-full py-2 rounded ${cart.find((c) => c.id === item.id)
                          ? 'bg-red-500 text-white'
                          : 'bg-green-600 text-white'
                        }`}

                    >
                      {cart.find((c) => c.id === item.id)
                        ? 'Remove from Cart'
                        : 'Add to Cart'}
                    </button>
                    <Link to={`/product/${item.id} `}>View Details</Link>
                  </div>
                ))}
            </div>
          )}
        </main>
      </div>

      <footer className={changecolor === "black" ? "bg-gray-800 text-white mt-20 ml-60 p-10 bg-black text-white" : "bg-gray-800 text-white mt-20 ml-60 p-10"}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm ml-90">&copy; {new Date().getFullYear()} MyStore. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Header;
