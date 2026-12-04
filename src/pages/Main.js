
import React from 'react';
import ProductList from './ProductList';
import '../assets/css/Main.css';

function Main() {
  return (
    <main className="oatly_main">

      {/* 브랜드 메인 비주얼 */}
      {/* 메인 비주얼 */}
      <section className="hero">
          <img
              src={`${process.env.PUBLIC_URL}/images/oatly-hero.png`}
              alt="Oatly 브랜드 메인 이미지"
          />
      </section>

      {/* 상품 등록 및 상품 목록 */}
      <section className="product_section">


        <ProductList />
      </section>

    </main>
  );
}

export default Main;
