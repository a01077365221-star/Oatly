import React from 'react'

function Product({product, onRemove}) {
    const formatPrice=(priceStr)=>{
        if(!priceStr) return ''; //입력값이 비어있는 경우, 전달되지 않는 경우 빈문자로 표시됩니다.
        // 입력된 문자에 , 기호가 있는지 있으면 제거합니다.
        const numberPrice = parseInt(priceStr.toString().replace(/,/g,''),10);

        if(isNaN(numberPrice)) return priceStr; //유효성 검사 실시
        return numberPrice.toLocaleString(); //천단위 구분기호 넣기
    }
    return (
        <>
            <li>
                <img src={`${process.env.PUBLIC_URL}/images/${product.image}`} alt='' />
                <p>상품명 : {product.name}</p>
                <p className='price'>상품가격 : {formatPrice(product.price)}원</p>
                <p><input type='button' className='del_btn' value='삭제하기' onClick={()=>onRemove(product.id)}/></p>
            </li>
        </>
    )
}

export default Product