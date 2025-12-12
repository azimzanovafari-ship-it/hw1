import ProductCard from '../features/ProductCard';
import product1 from '../images/product1.png';
import product2 from '../images/product2.png';
import product3 from '../images/product3.png';
import product4 from '../images/product4.png';

export default function Products() {
  return (
    <section className='products container'>
        <ProductCard 
            image={product1} 
            title={"Упаковка"} 
            count={50} 
            description={"Сделано из крафт-бумаги или плотного картона. Упаковки имеют различные формы и расцветки, изготовим форму под заказ."}/> 
            {/* пропсы */}
        <ProductCard 
            image={product2} 
            title={"Пакеты"} 
            count={200} 
            description={"С прямоугольным дном. От 10 см до 60 см по высоте. Материалы: картон, крафт-бумага. Различные расцветки и дизайн."}
        />
        <ProductCard 
            image={product3} 
            title={"Кейсы"} 
            count={30} 
            description={"Подойдет для документов и других бумаг. Различные расцветки, размеры и плотность. Материал: прессованная бумага."}
        />
        <ProductCard 
            image={product4} 
            title={"Другие изделия "} 
            count={100} 
            description={"Нестандартные упаковки, кейсы и другие изделия различных размеров и конфигураций. Изготовим в кратчайшие сроки."}
        />
    </section>
  )
}
