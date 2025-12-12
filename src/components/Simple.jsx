import content_image from '../assets/images/image.jpg';

const Simple = () => {
  return (
    <div className='simple'>
        <div className="container simple__content">
            <div className="simple__wrapper">
                <h2 className='simple__title'>Simple скетчбук</h2>
                <p className='simple__text'>80 листов, твердая обложка, бумага Fabriano 200 г/м2. Подойдет и для графики и для акварели. Для самых смелых творческих замыслов!</p>
                <button className='simple__btn'>Купить</button>
            </div>
            <div className="simple__wrapper">
                <img className='simple__image' src={content_image} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Simple
