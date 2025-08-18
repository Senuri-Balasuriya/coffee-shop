import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AboutUsPage: React.FC = () => {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 700,
      easing: "ease-in",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="min-h-screen pt-2 bg-coffee-texture">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-20 text-center" data-aos="fade-up">
        <img
          src="dist\about1.jpg"
          alt="Coffee beans"
          className="w-full  max-h-[32rem] object-cover rounded-2xl shadow-lg mb-6"
        />
        <h1 className="mb-6 text-5xl font-bold text-coffee">About Us</h1>
        <p className="max-w-2xl text-lg text-gray-700">
          Welcome to Coffee Shop! We are passionate about delivering the finest coffee experience. 
          Our journey started with a love for quality beans and a desire to create a cozy space for coffee lovers. 
          Enjoy our handpicked selection and warm atmosphere.
        </p>
      </section>

      {/* Mission Section */}
      <section className="flex flex-col items-center gap-10 px-6 py-16 text-center bg-brandDark md:flex-row" data-aos="fade-right">
        <div className="md:w-1/2">
          <h2 className="mb-6 text-5xl font-bold text-white text-coffee">Our Mission</h2>
          <p className="max-w-2xl text-lg text-white">
            Our mission is to bring people together over a cup of coffee, whether you're here to work, relax, 
            or catch up with friends. We source our beans ethically and roast them to perfection.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src="dist\about2.jpg"
            alt="Coffee shop mission"
            className="w-full max-h-[36rem] object-cover rounded-2xl shadow-md"
          />
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-[#6f4e37] via-[#4e342e] to-[#3e2723] text-center" data-aos="fade-left">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-6 text-3xl font-semibold text-white">Our Values</h2>
          <div className="grid gap-8 text-gray-100 md:grid-cols-3">
            <div className="flex flex-col items-center p-6 shadow-md rounded-xl bg-coffee" data-aos="zoom-in">
              <img
                src="https://images.unsplash.com/photo-1527169402691-a3f2a9936d6a"
                alt="Quality coffee"
                className="object-cover w-20 h-12 mb-4 rounded-full"
              />
              <h3 className="mb-3 text-xl font-bold">Quality</h3>
              <p>We handpick the best beans and brew with care to ensure every sip is perfect.</p>
            </div>
            <div className="flex flex-col items-center p-6 shadow-md rounded-xl bg-coffee" data-aos="zoom-in" data-aos-delay="200">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
                alt="Community"
                className="object-cover w-20 h-20 mb-4 rounded-full"
              />
              <h3 className="mb-3 text-xl font-bold">Community</h3>
              <p>We believe coffee is more than a drink — it’s about connecting people together.</p>
            </div>
            <div className="flex flex-col items-center p-6 shadow-md rounded-xl bg-coffee" data-aos="zoom-in" data-aos-delay="400">
              <img
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e"
                alt="Sustainability"
                className="object-cover w-20 h-20 mb-4 rounded-full"
              />
              <h3 className="mb-3 text-xl font-bold">Sustainability</h3>
              <p>We are committed to ethical sourcing and eco-friendly practices for a better future.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="px-6 py-20 text-center" data-aos="fade-up">
        <h2 className="mb-4 text-3xl font-semibold text-coffee">Thank You for Being Part of Our Story!</h2>
        <p className="max-w-2xl mx-auto mb-8 text-gray-700">
          Whether you’re enjoying a quiet morning coffee, a study session, or meeting friends, 
          we’re grateful to share these moments with you. Cheers to many more!
        </p>
        
      </section>
    </div>
  );
};

export default AboutUsPage;
