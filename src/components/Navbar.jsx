import {navIcons, navLinks} from "/src/constants/index.js";
import dayjs from "dayjs";

const Navbar = () => {
    return <nav>
        <div>
            <img className='h-7' src="/src/assets/Images/Windows_logo_-_2021.svg.png" alt="logo"/>
            <p className='font-bold'>Joseph Mulwa</p>

            <ul>
                {navLinks.map(({id, name}) => (
                    <li key={id}>
                        <p>{name}</p>
                    </li>
                ))}
            </ul>
        </div>
        <div>
            <ul>
                {navIcons.map(({id, img}) => (
                    <li key={id}>
                        <img src={img} className='icon-hover' alt={`icon-${id}`}/>
                    </li>
                ))}
            </ul>
            <time>
                {dayjs().format('MMMM D, YYYY hh:mm A')}
            </time>
        </div>

    </nav>


}
export default Navbar
