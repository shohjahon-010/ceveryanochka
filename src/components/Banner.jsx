import React from "react";

function Banner() {
  return (
    <div className="banner">
      <div className="">
        <div
          className="d-flex justify-content-between align-items-center footer-icons"
          role="list"
        >
          <div className="footer-item">
            <i class="fs-3 fa-solid fa-bars" role="listitem" tabIndex={0}></i>
            <span>Каталог</span>
          </div>
          <div className="footer-item" role="listitem" tabIndex={0}>
            <i class=" fs-4 fa-solid fa-heart"></i>

            <span>Избранное</span>
          </div>
          <div className="footer-item" role="listitem" tabIndex={0}>
            <i class="fs-3 fa-solid fa-box-open"></i>
            <span>Заказы</span>
          </div>
          <div className="footer-item" role="listitem" tabIndex={0}>
            <i class="fs-3 fa-solid fa-cart-shopping"></i>
            <span>Корзина</span>
          </div>
          <div>
            <img src="./img/avatar.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner;
