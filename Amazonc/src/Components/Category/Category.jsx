import React from 'react';
import { categoryInfos } from './CategoryFullInfo';
import CategoryCard from './CategoryCard';
import classes from './category.module.css'
function Category() {
  return (
    <section className={classes.category__container}>
      {categoryInfos.map((infos, index) => (
        <CategoryCard key={index} data={infos} />
      ))}
    </section>
  );
}

export default Category;
