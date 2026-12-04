
import React,{useState} from 'react'

function ProductInput({image, name, price, onDataChange, onCreate}) {
    // error 상태변수 선언
    const [errors, setErrors] = useState({});

    // 유효성 검사 함수
    const validate=()=>{
        const newErrors = {};

        // 1. 이미지 파일 확장자 유효성 검사
        if(!image.trim()){
            newErrors.image="이미지 파일명을 입력하세요."
        }else if(!/\.(jpg|jpeg|png|gif)$/i.test(image)){
            newErrors.image="유효한 이미지 확장자(jpg, jpeg, png, gif)를 입력하세요.";
        }

        // 2. 상품명 유효성검사
        if(!name.trim()){
            newErrors.name="상품명을 입력하세요.";
        }

        // 3. 가격정보 유효성 검사
        if(!price.trim()){
            newErrors.price="가격정보를 입력하세요.";
        }else if(!/^\d+$/.test(price)){ //숫자인지 아닌지를 판단해야
            newErrors.price="가격정보는 숫자만 입력 가능합니다."
        }
        setErrors(newErrors);

        // 위 항목 모두 이상없이 입력이 되었다면 리턴을 하여 데이터가 정상적으로 입력할 수 있도록 합니다.
        return Object.keys(newErrors).length===0; //에러 모두 없음
    }

    // 위 유효성 검사가 모두 통과되면 onCreate() 함수 호출하여 데이터 입력/출력하게 함.
    const handleClick=()=>{
        if(validate()){
            //만약에 값이 참이면 
            //실행한다.
            onCreate();
        }
    }
    
    // 숫자정보에 천단위 구분기호 넣기
    const formatPrice = (numStr) => {
        if (!numStr) return '';
        return parseInt(numStr, 10).toLocaleString();
    }

    // 가격정보를 입력시 실행되는 함수
    const handlePriceChange = (e) => {
        // 입력한 가격정보에서 숫자만 추출
        const onlyNumbers = e.target.value.replace(/[^\d]/g, '');

        // 부모에게 숫자만 전달
        onDataChange({ target: { name: 'price', value: onlyNumbers } });
    }
    
    // 입력양식에 입력하지 않은 경우 바로 아래 메시지 나오는 서식
    const errorStyle={
        color:'#ff0000',
        fontSize:'12px'
    }

    return (
        <>
            <div className='create'>
                <p>
                    <label htmlFor="img_filename">이미지 파일명 : </label>
                    <input
                        type="text"
                        id="img_filename"
                        name="image"
                        placeholder="이미지 파일명을 입력하세요. 예)파일명.확장자"
                        onChange={onDataChange}
                        value={image}
                    />
                    {/* 입력하지 않을 경우 아래 메시지 나오게 하기 */}
                    {errors.image&&<div style={errorStyle}>{errors.image}</div>}
                </p>

                <p>
                    <label htmlFor="product_name">상품명 : </label>
                    <input
                        type="text"
                        id="product_name"
                        name="name"
                        placeholder="상품명을 입력하세요 예)오틀리 귀리음료 semi"
                        onChange={onDataChange}
                        value={name}
                    />
                    
                    {/* 입력하지 않을 경우 아래 메시지 나오게 하기 */}
                    {errors.name&&<div style={errorStyle}>{errors.name}</div>}
                </p>


                <p>
                    <label htmlFor="price_info">가격정보 : </label>
                    <input
                        type="text"
                        id="price_info"
                        name="price"
                        placeholder="가격정보를 입력하세요. 예)99999"
                        onChange={handlePriceChange}
                        value={formatPrice(price)}
                    />
                    {/* 입력하지 않을 경우 아래 메시지 나오게 하기 */}
                    {errors.price&&<div style={errorStyle}>{errors.price}</div>}                    
                </p>



                <p>
                    <input
                        type="button"
                        value="내용입력"
                        className='submit_btn'
                        onClick={handleClick}
                    />
                </p>
            </div>
        </>
    )
}

export default ProductInput
