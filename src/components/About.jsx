import mainCard from "../images/mainCard.png";
import card1 from "../images/card1.png";
import card2 from "../images/card2.png";
import card3 from "../images/card3.png";

export default function About() {
  return (
    <section className="about">
      <div className="container about__content">
        <div className="about__results">
          <div className="about__variants">
            <img src={card1} alt="" className="about__variants-image" />
            <div>
              <span className="about__variants-name">V.1</span>
              <b className="about__variants-text">Результат вашего обучения</b>
            </div>
          </div>
          <div className="about__variants">
            <img src={card2} alt="" className="about__variants-image" />
            <div>
              <span className="about__variants-name">V.2</span>
              <b className="about__variants-text">Результат вашего обучения</b>
            </div>
          </div>
          <div className="about__variants">
            <img src={card3} alt="" className="about__variants-image" />
            <div>
              <span className="about__variants-name">V.3</span>
              <b className="about__variants-text">Результат вашего обучения</b>
            </div>
          </div>
        </div>
        <div className="about__below">
          <div className="about__wrapper">
            <img className="about__image" src={mainCard} alt="mainCard" />
          </div>
          <div className="about__wrapper">
            <h2 className="about__title">Максимальная белизна</h2>
            <p className="about__text">
              Для повышения белизны, гладкости и мягкости в состав бумажной
              массы вводят белые минеральные вещества: мел, тальк, каолин и др.
              Эта операция называется наполнением. Отлив бумажного листа
              осуществляют на бумагоделательной машине, важнейшей частью которой
              является непрерывно движущаяся (как транспортер) металлическая или
              капроновая сетка.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
