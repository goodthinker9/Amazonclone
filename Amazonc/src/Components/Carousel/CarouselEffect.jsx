import React from 'react'
import { Carousel } from 'react-responsive-carousel'
import { img } from './images/data'
import "react-responsive-carousel/lib/styles/carousel.min.css";
import classes from './Carousel.module.css'

function CarouselEffect() {
  return (
    <div className={classes.carousel__wrapper}>
      <Carousel
        autoPlay={true}
        infiniteLoop={true}
        showIndicators={false}
        showThumbs={false}
        transitionTime={600}
        interval={4000}
      >
        {img.map((imageItemLink, i) => (
          <img key={i} src={imageItemLink} alt={`Slide ${i + 1}`} />
        ))}
      </Carousel>
      <div className={classes.hero__img}></div>
    </div>
  );
}

export default CarouselEffect;
