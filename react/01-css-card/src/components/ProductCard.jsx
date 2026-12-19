import {Star} from 'lucide-react';
const ProductCard = () => {
  return (
    <>
        <article className='product-card'>
            <figure className='product-img'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTY3-BAWZO9UFy7SKS4avQXgjECSovbXtfuEi9yRDQ0A&s"/>
            </figure>

            <div className="product-details">
                <p className="rating">
                    <Star size={28} color='blue' fill='blue'/>
                   
                                       
                     (1,248)
                </p>

            </div>
        </article>
    </>
    
  )
}

export default ProductCard;
