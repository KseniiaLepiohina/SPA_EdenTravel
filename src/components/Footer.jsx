import logo from "../assets/logo.svg";
import { Icon } from "@iconify/react";

export default function Footer() {
  return (
    <footer>
      <section className="settings" >
        <section className="contact_container">
          <ul className="adress">
            <h3>Need any help?</h3>
            <li>Call 24/7 for any help</li>
            <li>
              <h2>+00 123 456 789</h2>
            </li>
          </ul>
          <ul className="adress">
            <li>Mail to our support team</li>
            <li>
              <h2>support@domain.com</h2>
            </li>
          </ul>
          <section className="subhelp">
            <ul>Follow us on</ul>
            <section className="follow">
              <li>
                <Icon
                icon="ic:baseline-facebook"
                color="#17C3B2"
                height={24}
                width={24}
                aria-label="facebook"
                />
              </li>
              <li>
                 <Icon
                icon="mdi:instagram"
                color="#17C3B2"
                height={24}
                width={24}
                aria-label="instagram"
                />
              </li>
              <li>
                <Icon
                icon="ri:twitter-x-fill"
                color="#17C3B2"
                height={24}
                width={24}
                aria-label="twitter"
                />
              </li>
              <li>
              
                <Icon
                icon="mdi:youtube"
                color="#17C3B2"
                height={24}
                width={24}
                aria-label="youtube"
                />
              </li>
            </section>
          </section>
        </section>

        <section className="follow">
          <ul className="nav_container">
            <h4>Company</h4>
            <li>About Us</li>
            <li>Testimonials</li>
            <li>Rewards</li>
            <li>Work with Us</li>
            <li>Meet the Team </li>
            <li>Blog</li>
          </ul>

          <ul className="nav_container">
            <h4>Support</h4>
            <li>Account</li>
            <li>Faq</li>
            <li>Legal</li>
            <li>Contact</li>
            <li>Affiliate Program </li>
            <li>Privacy Policy</li>
          </ul>
          <ul className="nav_container">
            <h4>Services</h4>
            <li>Community Program</li>
            <li>Investor Relations</li>
            <li>Rewards Program</li>
            <li>Points Plus</li>
            <li>Partners</li>
            <li>List My Hotel</li>
          </ul>

          <ul className="nav_container">
            <h4>Top Cities</h4>
            <li>Rome</li>
            <li>Madrid</li>
            <li>New York</li>
            <li>Hong Kong</li>
            <li>Paris</li>
            <li>Tokyo</li>
          </ul>
        </section>
      </section>
      <hr />
      <section className="bottom">
        <p>Copyright © 2023 Kunturi Design</p>
        <img src={logo} alt="EdenTravel" />
      </section>
    </footer>
  );
}
