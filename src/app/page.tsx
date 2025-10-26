"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Anchor, Crown, Ship, Trophy, Star, Mail } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="AquaLux"
          button={{
            text: "Charter Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Luxury Yacht Charters"
          description="Experience the ultimate in luxury with our exclusive fleet of premium yachts. Charter your perfect vessel for unforgettable ocean adventures."
          tag="Premium Fleet"
          tagIcon={Anchor}
          imageSrc="https://images.pexels.com/photos/3461205/pexels-photo-3461205.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Luxury yacht at sunset"
          imagePosition="right"
          buttons={[
            {
              text: "View Fleet",
              href: "product"
            },
            {
              text: "Contact Us",
              href: "contact"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="We create extraordinary maritime experiences through our collection of world-class luxury yachts, delivering unparalleled service and unforgettable moments on the open sea"
          buttons={[
            {
              text: "Our Story",
              href: "about"
            },
            {
              text: "Fleet Overview",
              href: "product"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardOne
          title="Yacht Features"
          description="Every yacht in our fleet comes equipped with premium amenities and luxury features designed for the ultimate charter experience"
          tag="Premium Amenities"
          tagIcon={Crown}
          features={[
            {
              title: "Luxury Cabins",
              description: "Elegantly appointed staterooms with premium linens and en-suite bathrooms",
              imageSrc: "https://images.pexels.com/photos/6510302/pexels-photo-6510302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Luxury yacht cabin interior"
            },
            {
              title: "Pool & Deck",
              description: "Expansive deck space with infinity pool and premium outdoor furniture",
              imageSrc: "https://images.pexels.com/photos/28434376/pexels-photo-28434376.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Yacht deck with swimming pool"
            },
            {
              title: "Navigation Bridge",
              description: "State-of-the-art navigation systems and professional crew quarters",
              imageSrc: "https://images.pexels.com/photos/5416430/pexels-photo-5416430.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Yacht navigation bridge"
            },
            {
              title: "Dining Experience",
              description: "Gourmet dining areas with professional chef and premium service",
              imageSrc: "https://images.pexels.com/photos/3055712/pexels-photo-3055712.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Yacht dining room"
            }
          ]}
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardOne
          title="Our Fleet"
          description="Discover our exclusive collection of luxury yachts available for charter"
          tag="Available Now"
          tagIcon={Ship}
          products={[
            {
              id: "1",
              name: "Azure Dream",
              price: "$25,000/day",
              imageSrc: "https://images.pexels.com/photos/34427759/pexels-photo-34427759.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Azure Dream mega yacht"
            },
            {
              id: "2",
              name: "Ocean Majesty",
              price: "$18,000/day",
              imageSrc: "https://images.pexels.com/photos/15186503/pexels-photo-15186503.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Ocean Majesty sailing yacht"
            },
            {
              id: "3",
              name: "Serenity Elite",
              price: "$30,000/day",
              imageSrc: "https://images.pexels.com/photos/15186496/pexels-photo-15186496.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Serenity Elite luxury yacht"
            }
          ]}
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardTwo
          title="Excellence at Sea"
          description="Our track record speaks for itself"
          tag="Proven Results"
          tagIcon={Trophy}
          metrics={[
            {
              id: "1",
              value: "500+",
              description: "Successful Charters Completed"
            },
            {
              id: "2",
              value: "98%",
              description: "Client Satisfaction Rate"
            },
            {
              id: "3",
              value: "25",
              description: "Luxury Yachts in Fleet"
            },
            {
              id: "4",
              value: "15+",
              description: "Years of Experience"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="Client Testimonials"
          description="Hear from our valued clients about their exceptional yacht charter experiences"
          tag="Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "James Morrison",
              role: "CEO",
              company: "Pinnacle Ventures",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/5716037/pexels-photo-5716037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "James Morrison portrait"
            },
            {
              id: "2",
              name: "Sarah Wellington",
              role: "Managing Partner",
              company: "Elite Holdings",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Wellington portrait"
            },
            {
              id: "3",
              name: "Robert Chen",
              role: "Investment Director",
              company: "Pacific Capital",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/9198310/pexels-photo-9198310.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Robert Chen portrait"
            },
            {
              id: "4",
              name: "Isabella Martinez",
              role: "Executive Director",
              company: "Luxury Lifestyle Group",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Isabella Martinez portrait"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Charter Inquiry"
          tagIcon={Mail}
          title="Ready to Set Sail?"
          description="Contact our charter specialists to plan your perfect luxury yacht experience. We'll help you find the ideal vessel for your next ocean adventure."
          inputPlaceholder="Enter your email"
          buttonText="Get Started"
          termsText="By submitting, you agree to receive information about our yacht charter services and special offers."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="AquaLux"
          columns={[
            {
              items: [
                {
                  label: "Fleet",
                  href: "product"
                },
                {
                  label: "Services",
                  href: "feature"
                },
                {
                  label: "About Us",
                  href: "about"
                }
              ]
            },
            {
              items: [
                {
                  label: "Charter Inquiry",
                  href: "contact"
                },
                {
                  label: "Reviews",
                  href: "testimonial"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}