"use client";
import React, { useEffect, useState } from "react";
import { Container, Dropdown, Card } from "react-bootstrap";
import ReactGA from "react-ga4";

import Layout from "../../components/layout/layout";
import StarRating from "../../components/starRating/starRating";
import shopGif from "@/assets/Images/shop.gif";
import logo from "@/assets/Images/pngwing.com (6).png";
import Link from "next/link";
import { IoCheckmark } from "react-icons/io5";
import { getContrastTextColor, setItemToSessionStorage } from "@/lib/utils";
import { connect } from "react-redux";
import { productsActions } from "@/lib/redux/actions";
import { homeReduxConstants } from "@/lib/constants";
import Spinner from "../../components/spinner/spinner";

const mainHeadingContent = {
  title: "About Us",
  style: {
    background: `transparent url('${shopGif.src}') no-repeat padding-box`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  description:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
};

const brands = [
  {
    name: "Chanel",
    value: "Chanel",
  },
  {
    name: "Gap",
    value: "Gap",
  },
  {
    name: "Levis",
    value: "Levis",
  },
  {
    name: "Cardinal",
    value: "Cardinal",
  },
  {
    name: "Wrangler",
    value: "Wrangler",
  },
  {
    name: "Converse",
    value: "Converse",
  },
];

const sizes = [
  {
    name: "XS",
    value: "xs",
  },
  {
    name: "S",
    value: "s",
  },
  {
    name: "M",
    value: "m",
  },
  {
    name: "L",
    value: "l",
  },
  {
    name: "XL",
    value: "xl",
  },
  {
    name: "XXL",
    value: "xxl",
  },
];
const colors = [
  {
    name: "green",
    value: "green",
  },
  {
    name: "red",
    value: "red",
  },
  {
    name: "pink",
    value: "pink",
  },
  {
    name: "black",
    value: "black",
  },
  {
    name: "yellow",
    value: "yellow",
  },
  {
    name: "gray",
    value: "gray",
  },
];
const prices = [
  {
    name: "$0 - $100",
    value: "$0 - $100",
  },
  {
    name: "$100 - $300",
    value: "$100 - $300",
  },
  {
    name: "$300 - $500",
    value: "$300 - $500",
  },
  {
    name: "$500 - $1000",
    value: "$500 - $1000",
  },
];

const Shop = (props) => {
  const {
    getAllProducts,
    emptyProductsReducer,
    systemReducer: { spinnerActions },
    productReducer: { allProducts, productsPagination },
  } = props;

  const [filters, setFilters] = useState({
    sizes: [],
    brands: [],
    colors: [],
    priceRange: [],
  });
  const [pageData, setPageData] = useState([]);
  const [paginationData, setPaginationData] = useState({});
  const [pagination, setPagination] = useState({ page: 1, limit: 12 });

  //Handle filter change
  const handleCheckboxChange = (category) => (event) => {
    useEffect(() => {
      emptyProductsReducer();
    });
    const value = event.target.value;
    if (event.target.checked) {
      setFilters((prevFilters) => ({
        ...prevFilters,
        [category]: [...prevFilters[category], value],
      }));
    } else {
      setFilters((prevFilters) => ({
        ...prevFilters,
        [category]: prevFilters[category].filter((item) => item !== value),
      }));
    }
  };

  const isLoading = (key) => spinnerActions.includes(key);

  useEffect(() => {
    ReactGA.send({ hitType: "Shop", page: "All Products Page" });

    // getAllProducts(pagination, scrollToTop);
  }, [pagination]);

  useEffect(() => {
    if (allProducts?.length) {
      setPageData([...allProducts]);
    }
  }, [allProducts]);

  useEffect(() => {
    if (Object.keys(productsPagination || {}).length) {
      setPaginationData(productsPagination);
    }
  }, [productsPagination]);

  useEffect(() => {
    // return () => {
    //   emptyProductsReducer();
    // };
  }, []);

  return (
    <>
      {isLoading(homeReduxConstants.GET_ALL_PRODUCTS) && <Spinner />}
      <Layout>
        <Container
          fluid
          className={`h-3/5 text-white px-0  flex items-center`}
          style={mainHeadingContent.style}
        >
          <div className="h-full w-full flex flex-col justify-between">
            <div className="self-center my-auto ms-auto">
              <p className="shop-now md:w-3/5  md:ms-auto">
                The Latest At The Moment
              </p>
            </div>
            <div className="self-end me-auto p-2">
              <p className="fw-light">SPECIAL PRICE</p>
              <p className="shop-now">30%</p>
              <h5 className="text-end">OFF</h5>
            </div>
          </div>
        </Container>
        <Container>
          <div className="py-5">
            <h4 className="fw-bold text-2xl">PRODUCT</h4>
          </div>
          <div className="bg-white rounded flex justify-between w-full">
            <Dropdown className="w-full">
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="h-16 md:w-2/5 w-3/5 green-background-color border-0"
              >
                FILTERS
              </Dropdown.Toggle>
              <Dropdown.Menu className="px-5 py-3 md:w-2/5 w-auto shadow">
                <div>
                  <h5 className="font-bold md:pb-5 pb-3">BRAND</h5>
                  <div>
                    <div className="space-y-3">
                      {brands.map((b) => (
                        <div className="flex items-center" key={b.value}>
                          <input
                            id={b.name}
                            type="checkbox"
                            value={b.value}
                            checked={filters.brands.includes(b.value)}
                            onChange={handleCheckboxChange("brands")}
                            className="accent-[#29D30A] h-6 w-6 text-white-600"
                          />
                          <label
                            htmlFor={b.name}
                            className="ml-2 text-sm text-gray-700 h5 font-normal mb-0"
                          >
                            {b.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <hr className="my-4" />
                <div>
                  <h4 className="font-bold md:pb-5 pb-3">SIZE</h4>
                  <div>
                    <div className="space-y-3">
                      {sizes.map((s) => (
                        <div className="flex items-center" key={s.value}>
                          <input
                            id={s.name}
                            type="checkbox"
                            value={s.value}
                            checked={filters.sizes.includes(s.value)}
                            onChange={handleCheckboxChange("sizes")}
                            className="accent-[#29D30A] h-6 w-6 text-white-600"
                          />
                          <label
                            htmlFor={s.name}
                            className="ml-2 text-sm text-gray-700 h5 font-normal mb-0"
                          >
                            {s.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <hr className="my-4" />
                <div>
                  <h4 className="font-bold md:pb-5 pb-3">COLOR</h4>
                  <div>
                    <div className="md:columns-4 columns-3 space-y-2">
                      {colors.map((c) => (
                        <div
                          className="flex items-center justify-center colors-div"
                          key={c.value}
                        >
                          <input
                            id={c.name}
                            type="checkbox"
                            value={c.value}
                            checked={filters.colors.includes(c.value)}
                            onChange={handleCheckboxChange("colors")}
                            className="peer relative appearance-none p-4 rounded-full cursor-pointer "
                            style={{ backgroundColor: c.value }}
                          />
                          {filters?.colors.includes(c.value) ? (
                            <label
                              htmlFor={c.name}
                              className={`absolute ${getContrastTextColor(
                                c.value
                              )} cursor-pointer`}
                            >
                              <IoCheckmark size={30} />
                            </label>
                          ) : (
                            <></>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <hr className="my-4" />
                <div>
                  <h4 className="font-bold md:pb-5 pb-3">PRICE</h4>
                  <div>
                    <div className="space-y-3">
                      {prices.map((p) => (
                        <div className="flex items-center" key={p.value}>
                          <input
                            id={p.name}
                            type="checkbox"
                            value={p.value}
                            checked={filters.priceRange.includes(p.value)}
                            onChange={handleCheckboxChange("priceRange")}
                            className="accent-[#29D30A] h-6 w-6 text-white-600"
                          />
                          <label
                            htmlFor={p.name}
                            className="ml-2 text-sm text-gray-700 h5 font-normal mb-0"
                          >
                            {p.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pt-4 text-center">
                  <button
                    className="w-full py-3 border-1 border-green-400 rounded mt-auto"
                    onClick={() =>
                      setFilters({
                        brands: [],
                        sizes: [],
                        colors: [],
                        priceRange: [],
                      })
                    }
                  >
                    Reset Filters
                  </button>
                </div>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1  gap-4 py-3">
            {pageData?.length > 0 &&
              pageData.map((item) => (
                <Link
                  key={item._id}
                  href={`/shop/product-details`}
                  className="text-decoration-none"
                  onClick={() =>
                    setItemToSessionStorage(
                      "productDetail",
                      JSON.stringify(item)
                    )
                  }
                >
                  <Card className="border-grey cursor-pointer">
                    <Card.Img
                      src={logo.src}
                      width={200}
                      height={200}
                      alt="logo"
                      className="rounded-b-none img-fluid"
                    />
                    <Card.Body>
                      <StarRating rating={3} />
                      <Card.Title className="pb-4 border-bottom font-semibold">
                        {item?.productName}
                      </Card.Title>
                      <Card.Text className="pt-4 pb-2">
                        {item?.longDescription}
                      </Card.Text>
                    </Card.Body>
                    <Card.Footer className="border-0 pt-0 pb-4 bg-transparent flex justify-between items-center">
                      <h3 className="green-text-color mb-0 font-semibold text-2xl">
                        ${item?.price}
                      </h3>
                      <div>
                        {item?.stock ? (
                          <>Stock : {item?.stock}</>
                        ) : (
                          <span className="text-red-500">Out of stock</span>
                        )}
                      </div>
                    </Card.Footer>
                  </Card>
                </Link>
              ))}
          </div>
          <div className="flex items-center justify-center ">
            <button
              className="border-2 border-green-500 px-4 py-3"
              disabled={pagination.page === paginationData?.totalPages}
              onClick={() => {
                setPagination({ ...pagination, page: pagination.page + 1 });
              }}
            >
              See More
            </button>
          </div>
        </Container>
      </Layout>
    </>
  );
};

const mapStateToProps = (state) => ({
  productReducer: state.productsReducer,
  systemReducer: state.systemReducer,
});

const mapDispatchToProps = (dispatch) => ({
  getAllProducts: (params, functExecuteAfterSuccess) =>
    dispatch(productsActions.getAllProducts(params, functExecuteAfterSuccess)),
  emptyProductsReducer: () => dispatch(productsActions.emptyProductsReducer()),
});

export default connect(mapStateToProps, mapDispatchToProps)(Shop);
