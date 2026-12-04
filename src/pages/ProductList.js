import React, {useState, useRef} from 'react'
import ProductInput from './ProductInput';
import Product from './Product';
import dummy from '../assets/db/product.json'; //json데이터 파일 불러오기

function ProductList() {
    // 1. 데이터를 초기값으로 사용합니다.
    const[products, setProducts] = useState(dummy.products); //db파일 데이터 가져오기

    // 2. 기존 json데이터 개수에 1을 더하여 추가해야
    const nextId = useRef(products.length+1); //5가 되어야

    // 3. 해당 아이디 값을 가지고 데이터 삭제하는 함수
    const onRemove=(id)=>{
        // id가 일치하는 지 여부
        setProducts(products.filter((product)=>product.id!==id));
    }   

    // 4. 데이터 입력을 위한 함수(image, name, price)
    const [inputs, setInputs] = useState({
        image:'',
        name:'',
        price:''
    });

    // 5. 비구조화 할당 문법으로 각각 데이터 state값 변수에 담기
    const {image, name, price} = inputs;

    // 6. 데이터 변경을 위한 함수
    const onDataChange = (e)=>{
        // name과 value는 값이 변경되는 input태그의 속성을 비구조화 할당한다.
        const {name, value} = e.target;

        // state값 변경하기
        setInputs({
            ...inputs, //변경되는 것 외에 나머지 속성값을 의미함
            [name]:value
        });
    }

    // 7. 데이터 입력을 위한 함수
    const onCreate = ()=>{
        // 새롭게 배열 데이터를 추가하기 위한 함수
        const product={
            id:'a'+nextId.current, //배열 데이터 값 앞에 'a'문자를 붙임
            image,
            name,
            price
        };

        // 기존 배열의 뒤에 새로 입력한 데이터가 추가될 수 있도록 합니다.
        setProducts([...products, product]);

        // 사용자가 데이터 입력 후 내용입력 버튼 클릭하면 입력된 폼 내용 지우기
        setInputs({
            image:'',
            name:'',
            price:''
        });

        // 기존 배열값 순서에 1을 더하여 계속 추가합니다.
        nextId.current=+1;
    }



  return (
    <>
    {/* 1. 입력을 위한 컴포넌트 */}
    <ProductInput
        image={image}
        name={name}
        price={price}
        onDataChange={onDataChange}
        onCreate={onCreate}
        />

    {/* 2. 출력리스트를 위한 컴포넌트 */}
    <ul className='product_list'>
        {products.map((product)=>
            <Product product={product} key={product.id} onRemove={onRemove} />
        )}
    </ul>
    </>
  )
}

export default ProductList