import React from 'react'

function YangilikCard({rasm, price, yulduz}) {
  return (
    <div className="col-xl-3 col-md-4 col-sm-6 col-12">
    <div className="blenchik">
      <img className="img-fluid" src={rasm} alt="" />
      <h4 className="fw-bold">599,99 ₽</h4>
      <h5>{price}</h5>
      <img className="img-fluid" src={yulduz} alt="" />
      <button className=" btn w-100 mt-1 px-5 py-2 border-success buton text-success">
        В корзину
      </button>
    </div>
  </div>
  )
}

export default YangilikCard
