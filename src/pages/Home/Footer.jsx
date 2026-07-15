import logo from '../../assets/images/logo.png'
import { FaGithub, FaLinkedin} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import './Footer.css';
export function Footer(){
    return(
        <>
            <section>
                <div className="footer-container">
                    <img src={logo} alt="CampusConnect"/>
                    <h3>CampusConnect</h3>
                    <p>Connecting students through a safe and trusted marketplace for buying and selling campus essentials.</p>
                    <h4>Connect</h4>
                    <div className="social-icons">
                        <a href="https://github.com/vanshika-bhalla">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/vanshika-bhalla-476674337">
                            <FaLinkedin />
                        </a>
                        <a href="mailto:v625anshika@gmail.com">
                            <MdEmail />
                        </a>
                    </div>
                    <div className='developer-container'>
                        <p>© 2025 CampusConnect. All rights reserved.</p>
                        <p>Made for Students by Developer Vanshika Bhalla.</p>
                    </div>
                    
                </div>
            </section>
        </>
    );
}