import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar" role="navigation" aria-label="Главное меню">
      <div className="navbar-logo" tabIndex={0}>
        <img
          src="./img/logo1.png"
          alt="Северяночка логотип"
        />
        СЕВЕРЯНОЧКА
      </div>
      <button className="btn-catalog" aria-label="Каталог товаров">
        Каталог
      </button>

      <div className="search-container">
        <input type="search" placeholder="Найти товар" aria-label="Поиск товара" />
       <i class="fa-solid fa-magnifying-glass"></i>
      </div>

      <div className="nav-icons" role="list">
        <div className="nav-item" role="listitem" tabIndex={0}>
        <i class=" fs-4 fa-solid fa-heart"></i>
        
          <span>Избранное</span>
        </div>
        <div className="nav-item" role="listitem" tabIndex={0}>
        <i class="fs-3 fa-solid fa-box-open"></i>
          <span>Заказы</span>
        </div>
        <div className="nav-item" role="listitem" tabIndex={0}>
        <i class="fs-3 fa-solid fa-cart-shopping"></i>
          <span>Корзина</span>
        </div>
      </div>

      <div
        className="profile"
        tabIndex={0}
        aria-haspopup="true"
        aria-expanded="false"
        aria-label="Профиль пользователя Алексей"
      >
        <img
          src="./img/avatar.png"
          alt="Профиль Алексей"
        />
        <span>Алексей</span>
      </div>
    </nav>
  );
};

export default Navbar;
