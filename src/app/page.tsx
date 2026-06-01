"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TeamCardSix from '@/components/sections/team/TeamCardSix';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Leaf, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumLarge"
        background="noise"
        cardStyle="solid"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Team",
          id: "team",
        },
        {
          name: "Partners",
          id: "partners",
        },
        {
          name: "FAQs",
          id: "faqs",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Sphère"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      imagePosition="right"
      title="Experience Culinary Excellence at Sphère"
      description="A modern dining experience where exquisite flavors meet elegant ambiance. Indulge in our seasonal menus crafted with passion."
      kpis={[
        {
          value: "10+",
          label: "Years of Excellence",
        },
        {
          value: "3",
          label: "Culinary Awards",
        },
        {
          value: "Thousands",
          label: "Happy Guests",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Discover Our Menu",
          href: "#menu",
        },
        {
          text: "Book a Table",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/tasty-breaded-fish-with-puree-grilled-vegetables_651396-1447.jpg"
      imageAlt="Elegant restaurant interior with a beautifully plated dish"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/happy-woman-enjoying-dining-table-while-communicating-with-her-husband_637285-3516.jpg",
          alt: "Happy woman enjoying at dining table",
        },
        {
          src: "http://img.b2bpic.net/free-photo/friends-eating-pizza-side-view_23-2149872410.jpg",
          alt: "Friends eating pizza side view",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-presents-girl-ring_1398-4220.jpg",
          alt: "Man presents girl ring",
        },
        {
          src: "http://img.b2bpic.net/free-photo/person-eating-seaweed-snacks_23-2150519970.jpg",
          alt: "Person eating seaweed snacks",
        },
        {
          src: "http://img.b2bpic.net/free-photo/friends-eating-conversating-restaurant_23-2148006711.jpg",
          alt: "Friends eating and conversating in restaurant",
        },
      ]}
      avatarText="Loved by thousands of food enthusiasts"
      marqueeItems={[
        {
          type: "text",
          text: "Exquisite Flavors",
        },
        {
          type: "text-icon",
          text: "Fresh Ingredients",
          icon: Leaf,
        },
        {
          type: "text",
          text: "Award-Winning Chefs",
        },
        {
          type: "text-icon",
          text: "Elegant Ambiance",
          icon: Sparkles,
        },
        {
          type: "text",
          text: "Unforgettable Moments",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Our Story: Passion for Flavor"
      description={[
        "At Sphère, we believe in crafting memorable dining experiences. Founded with a vision to blend traditional techniques with contemporary culinary artistry, our restaurant is a haven for food lovers.",
        "We source the freshest local ingredients, ensuring every dish is a celebration of taste and quality. Join us on a gastronomic journey that delights all your senses.",
      ]}
      showBorder={false}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Seasonal, Local Ingredients",
          description: "Our commitment to freshness means we partner with local farms to bring you the finest seasonal produce and ethically sourced meats.",
          imageSrc: "http://img.b2bpic.net/free-photo/stack-bell-pepper-onion-red-tomatoes-green-tomatoes-cucumber-red-onion-leaves-piece-fabric-marble_114579-23536.jpg",
          imageAlt: "Fresh organic vegetables and herbs",
        },
        {
          title: "Expert Culinary Team",
          description: "Our chefs, with years of experience in fine dining, meticulously craft each dish, transforming simple ingredients into extraordinary flavors.",
          imageSrc: "http://img.b2bpic.net/free-photo/culinary-expert-commercial-kitchen-prepares-dish-with-fresh-basil-parsley_482257-124314.jpg",
          imageAlt: "Chef preparing a gourmet dish",
        },
        {
          title: "Elegant Ambiance",
          description: "Dine in an atmosphere of sophisticated comfort, where subtle lighting and tasteful decor create the perfect backdrop for your meal.",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-having-fun-night_23-2149236898.jpg",
          imageAlt: "Elegant restaurant dining area",
        },
        {
          title: "Signature Culinary Artistry",
          description: "Discover dishes that are not just food, but works of art. Our menu is a testament to innovative cooking and unique flavor profiles.",
          imageSrc: "http://img.b2bpic.net/free-photo/fish-barbecue-with-green-dip-sauce-white-plate_114579-3425.jpg",
          imageAlt: "Beautifully plated signature dish",
        },
      ]}
      title="A Taste of Distinction"
      description="Highlighting what makes dining at Sphère truly special, from our curated ingredients to our exceptional service."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      carouselMode="buttons"
      products={[
        {
          id: "p1",
          name: "Gourmet Pasta Carbonara",
          price: "€24",
          imageSrc: "http://img.b2bpic.net/free-photo/plate-pasta-with-homemade-pesto-sauce_114579-10675.jpg",
          imageAlt: "Gourmet Pasta Carbonara",
        },
        {
          id: "p2",
          name: "Seared Scallops with Saffron Risotto",
          price: "€32",
          imageSrc: "http://img.b2bpic.net/free-photo/pan-seared-scallops-black-plate_84443-85879.jpg",
          imageAlt: "Seared Scallops with Saffron Risotto",
        },
        {
          id: "p3",
          name: "Filet Mignon with Asparagus",
          price: "€45",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-grilled-meat-medalion-with-sauce-grilled-vegetables-wooden-board_141793-2979.jpg",
          imageAlt: "Filet Mignon with Asparagus",
        },
        {
          id: "p4",
          name: "Decadent Chocolate Lava Cake",
          price: "€14",
          imageSrc: "http://img.b2bpic.net/free-photo/brownie-with-chocolate-sauce-powdered-sugar_140725-7776.jpg",
          imageAlt: "Chocolate Lava Cake",
        },
        {
          id: "p5",
          name: "Sphère Seasonal Salad",
          price: "€18",
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-tuna-salad-white-bowl_1203-7388.jpg",
          imageAlt: "Sphère Seasonal Salad",
        },
        {
          id: "p6",
          name: "Artisan Bread Basket",
          price: "€8",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-delicious-bread-concept_23-2148648759.jpg",
          imageAlt: "Artisan Bread Basket",
        },
      ]}
      title="Our Signature Creations"
      description="Explore a selection of our most beloved and innovative dishes, crafted to perfection."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sophie L.",
          role: "Food Critic",
          company: "Gourmet Insights",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/person-happy-woman-clanging-glasses-wine-table-cafe_23-2148016787.jpg",
          imageAlt: "Sophie L. smiling",
        },
        {
          id: "t2",
          name: "Marc D.",
          role: "Entrepreneur",
          company: "Innovate Ventures",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/friends-taking-selfie-from-mobile-phone_1170-512.jpg",
          imageAlt: "Marc D. smiling",
        },
        {
          id: "t3",
          name: "Elara R.",
          role: "Lifestyle Blogger",
          company: "Taste & Travel",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stunning-caucasian-girl-red-jacket-smiling-cafe_197531-7700.jpg",
          imageAlt: "Elara R. smiling",
        },
        {
          id: "t4",
          name: "David K.",
          role: "Restaurant Owner",
          company: "Culinary Hub",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-people-hanging-out_23-2149436788.jpg",
          imageAlt: "David K. smiling",
        },
        {
          id: "t5",
          name: "Chloe M.",
          role: "Private Chef",
          company: "Artisan Kitchen",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-woman-sitting-cafe-eating-tasty-pie_285396-1079.jpg",
          imageAlt: "Chloe M. smiling",
        },
      ]}
      kpiItems={[
        {
          value: "5 Stars",
          label: "Average Rating",
        },
        {
          value: "98%",
          label: "Customer Satisfaction",
        },
        {
          value: "250+",
          label: "Glowing Reviews",
        },
      ]}
      title="What Our Guests Say"
      description="Hear from our cherished patrons who have experienced the magic of Sphère."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardSix
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      members={[
        {
          id: "tm1",
          name: "Chef Antoine Dubois",
          role: "Head Chef & Founder",
          imageSrc: "http://img.b2bpic.net/free-photo/chef-kitchen-pointing-towards-copyspace_23-2148006150.jpg",
          imageAlt: "Chef Antoine Dubois",
        },
        {
          id: "tm2",
          name: "Chef Clara Benoit",
          role: "Pastry Chef",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-cook-with-strawberries_23-2148972045.jpg",
          imageAlt: "Chef Clara Benoit",
        },
        {
          id: "tm3",
          name: "Isabelle Mercier",
          role: "Restaurant Manager",
          imageSrc: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661589.jpg",
          imageAlt: "Isabelle Mercier",
        },
      ]}
      title="Meet Our Culinary Team"
      description="The passionate individuals dedicated to creating your unforgettable dining experience at Sphère."
    />
  </div>

  <div id="partners" data-section="partners">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Local Harvest Farm",
        "Ocean Fresh Seafood",
        "Artisan Bakeries Co.",
        "Vineyard Estates",
        "Gourmet Dairy Producers",
        "Spice Route Suppliers",
        "Specialty Coffee Roasters",
      ]}
      title="Our Esteemed Partners"
      description="Proudly partnering with local farms and suppliers committed to quality and sustainability."
      speed={30}
    />
  </div>

  <div id="faqs" data-section="faqs">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How can I make a reservation?",
          content: "Reservations can be made directly through our website's contact form or by calling us during opening hours. We recommend booking in advance, especially for weekend evenings.",
        },
        {
          id: "f2",
          title: "Do you accommodate dietary restrictions?",
          content: "Yes, we strive to accommodate all dietary restrictions and allergies. Please inform us when making your reservation or upon arrival, and our chefs will be happy to assist.",
        },
        {
          id: "f3",
          title: "Is there a dress code?",
          content: "Sphère maintains a smart-casual dress code to enhance the dining experience for all our guests. Formal attire is not strictly required but is always welcome.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common inquiries about Sphère, including reservations, events, and dietary needs."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in Touch"
      title="Visit Us or Make a Reservation"
      description="We look forward to welcoming you to Sphère. Reach out for reservations, private events, or any other inquiries."
      inputPlaceholder="Your Email Address"
      buttonText="Send Message"
      termsText="By sending a message, you agree to our Privacy Policy and Terms of Service."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/abstract-blur-pastel-beautiful-peach-pink-color-sky-warm-tone-background-design-as-banner-slide-show-others_1258-52720.jpg"
      imageAlt="Subtle restaurant interior background"
      logoSrc="http://img.b2bpic.net/free-vector/flat-design-food-labels-template_23-2149094522.jpg"
      logoAlt="Sphère Restaurant Logo"
      logoText="Sphère"
      columns={[
        {
          title: "Discover",
          items: [
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Private Dining",
              href: "#contact",
            },
            {
              label: "Events",
              href: "#contact",
            },
          ],
        },
        {
          title: "About Us",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Our Team",
              href: "#team",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQs",
              href: "#faqs",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Sphère. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
