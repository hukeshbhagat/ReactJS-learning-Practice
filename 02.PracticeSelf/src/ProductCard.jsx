// 08/12 Destructuring props 

function ProductCard({productName,price,brand}) {
    return(
        <>
        <h2>{productName}</h2>
        <p>{price}</p>
        <p>{brand}</p>
        </>
    )
}

export default ProductCard