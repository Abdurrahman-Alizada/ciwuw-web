import React, { useEffect, useState } from "react";
import { Card, Container } from "react-bootstrap";

import { trendingItems } from "@/constants/home.constants";

import {
  Carousel,
  CarouselNext,
  CarouselItem,
  CarouselContent,
  CarouselPrevious,
} from "@/components/ui/carousel";

import StarRating from "../starRating/starRating";
import productImage from "@/assets/Images/womenImage.png";
import { connect } from "react-redux";
import { productsActions } from "@/lib/redux/actions";
import {
  encryptCartItems,
  setItemToSessionStorage,
  setItemTolocalStorage,
} from "@/lib/utils";
import { useRouter } from "next/navigation";

const RelatedProducts = (props) => {
  const {
    categoryId,
    selectedProductId,
    productReducer: { relatedProducts },
    // getProductsByCategoryId,
    handleOnProductClick,
  } = props;

  const router = useRouter();

  const [api, setApi] = useState(null);
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  useEffect(() => {
    // getProductsByCategoryId(categoryId);
  }, [categoryId]);

  useEffect(() => {
    if (relatedProducts.length) {
      setProducts(relatedProducts.filter((i) => i._id !== selectedProductId));
    }
  }, [relatedProducts]);

  return (
    <Container>
      <Carousel className="w-full py-4" setApi={setApi}>
        <div>
          <h3 className="mb-0 py-4 font-semibold text-3xl">RELATED</h3>
          <div className="md:block hidden">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </div>
        <CarouselContent>
          {products?.map((item) => (
            <CarouselItem
              className="sm:basis-3/3 md:basis-2/3 lg:basis-1/3"
              key={item._id}
            >
              <Card
                className="border-grey cursor-pointer"
                onClick={() => {
                  setItemTolocalStorage("productDetail", item);
                  router.push("/shop/product-details");
                  if (handleOnProductClick) {
                    handleOnProductClick();
                  }
                }}
              >
                <Card.Img
                  src={productImage.src}
                  width={200}
                  height={200}
                  alt="logo"
                  className="rounded-b-none img-fluid"
                />
                <Card.Body>
                  {item?.rating && <StarRating rating={item.rating} />}
                  <Card.Title className="pb-4">{item?.productName}</Card.Title>
                  <Card.Text className="pt-4 pb-2">
                    {item?.longDescription}
                  </Card.Text>
                </Card.Body>
                <Card.Footer className="border-0 pt-0 pb-4 bg-transparent">
                  <h3 className="green-text-color mb-0 text-lg font-semibold">
                    ${item?.price}
                  </h3>
                </Card.Footer>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="font-semibold md:hidden text-center py-3">
          {current} of {count}
        </div>
      </Carousel>
    </Container>
  );
};

const mapStateToProps = (state) => ({
  productReducer: state.productsReducer,
});

const mapDispatchToProps = (dispatch) => ({
  getProductsByCategoryId: (id) =>
    dispatch(productsActions.getProductsByCategoryId(id)),
});

export default connect(mapStateToProps, mapDispatchToProps)(RelatedProducts);
