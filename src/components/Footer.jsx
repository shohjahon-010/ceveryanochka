import React from "react";

function Footer() {
  return (
    <footer className="footer py-3 border-top">
      <div className="container">
        <div className="row align-items-center gy-3">
          <div className="col-12 col-lg-8">
            <div className="d-flex flex-wrap align-items-center gap-4">
              <div className="footer-logo">
                <img
                  src="./img/footer.png"
                  alt="footer logo"
                  className="img-fluid"
                  style={{ maxHeight: "50px" }}
                />
              </div>
              <ul className="d-flex flex-wrap gap-3 mb-0 ps-0 list-unstyled">
                <li>
                  <a
                    href="#!"
                    className="footer-link text-black text-decoration-none"
                  >
                    О компании
                  </a>
                </li>
                <li>
                  <a
                    href="#!"
                    className="footer-link text-black text-decoration-none"
                  >
                    Контакты
                  </a>
                </li>
                <li>
                  <a
                    href="#!"
                    className="footer-link text-black text-decoration-none"
                  >
                    Вакансии
                  </a>
                </li>
                <li>
                  <a
                    href="#!"
                    className="footer-link text-black text-decoration-none"
                  >
                    Статьи
                  </a>
                </li>
                <li>
                  <a
                    href="#!"
                    className="footer-link text-black text-decoration-none"
                  >
                    Политика обработки персональных данных
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className="d-flex flex-wrap gap-3 align-items-center justify-content-lg-end justify-content-center">
              <div className="d-flex gap-3 fs-4">
                <i className="fa-brands fa-instagram"></i>
                <i className="fa-brands fa-vk"></i>
                <i className="fa-brands fa-square-facebook"></i>
                <i className="fa-brands fa-odnoklassniki"></i>
              </div>
              <div className="d-flex align-items-center gap-2">
                <i className="fs-5 fa-solid fa-phone"></i>
                <span>8 800 777 33 33</span>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-12 d-flex justify-content-lg-end justify-content-center align-items-center gap-2">
            <span className="small">Дизайн</span>
            <img
              className="img-fluid"
              src="./img/logo-zasovskiy-small-black.png"
              alt="zasovskiy"
              style={{ maxHeight: "20px" }}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
