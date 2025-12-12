// rfc
import logo from '../images/Logo.svg';
import search from '../images/searchExit.svg';

export default function Header() {
  return (
    <header>
        <div className="container links">
            <div><img src={logo} alt="logo" /></div>
            <nav>
                <li>Продукция</li>
                <li>Материалы</li>
                <li>О нас</li>
                <li>Контакты</li>
                <img src={search} alt="" />
            </nav>
        </div>
    </header>
  )
}