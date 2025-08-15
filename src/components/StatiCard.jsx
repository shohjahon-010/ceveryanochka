import React from 'react'

function StatiCard({rasm, text, text2}) {
  return (
    <div className="col-xl-4 col-md-6 col-12">
    <div>
      <img className="img-fluid" src={rasm} alt="" />
      <p>05.03.2021</p>
      <h6 className="fw-bold fs-5">
        {text}
      </h6>
      <p>
        {text2}
      </p>
      <button className="btn border-0 buuton px-5 py-2 text-success">
        Подробнее
      </button>
    </div>
  </div>
  )
}

export default StatiCard
