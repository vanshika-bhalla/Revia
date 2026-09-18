import mark from '../../assets/images/mark.svg'
import { FaGithub, FaLinkedin} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import './Footer.css';
export function Footer(){
    return(
        <>
            <footer className="site-footer">
                <div className="footer-container">
                    <div className="footer-brand">
                        <img src={mark} alt=""/>
                        <h3>Revia</h3>
                    </div>
                    <p>Connecting students through a safe, verified marketplace for buying and selling campus essentials — no middlemen, no listing fees.</p>

                    <h4>Connect</h4>
                    <div className="social-icons">
                        <a href="https://github.com/vanshika-bhalla" aria-label="GitHub">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/vanshika-bhalla-476674337" aria-label="LinkedIn">
                            <FaLinkedin />
                        </a>
                        <a href="mailto:v625anshika@gmail.com" aria-label="Email">
                            <MdEmail />
                        </a>
                    </div>

                    <div className="developer-container">
                        <p>© 2025 Revia. All rights reserved.</p>
                        <p>Built for students, by Vanshika Bhalla.</p>
                    </div>
                </div>
            </footer>
        </>
    );
}