"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TeamCardTen from '@/components/sections/team/TeamCardTen';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="aurora"
        cardStyle="subtle-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="EliteFlow Plumbing"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitDualMedia
      background={{
        variant: "radial-gradient",
      }}
      title="Luxury Plumbing Solutions You Can Trust"
      description="24/7 expert emergency plumbing, high-end repairs, and full system installations. EliteFlow delivers precision and reliability for your home."
      tag="EliteFlow Plumbing"
      buttons={[
        {
          text: "Get Free Quote",
          href: "#contact",
        },
        {
          text: "Call 24/7 Service",
          href: "tel:5550199",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/male-jeweler-working-shop_23-2150914162.jpg?_wi=1",
          imageAlt: "Luxury home plumbing installation",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/nature-kitchen-flow-open-closeup_1203-5200.jpg?_wi=1",
          imageAlt: "Professional plumbing service",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990730.jpg",
          imageAlt: "Male plumber working to fix problems",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/sanitary-technician-gesturing-thumb-up_23-2147772204.jpg",
          imageAlt: "Sanitary technician gesturing thumb up",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/technician-checking-heating-system-boiler-room_169016-53608.jpg",
          imageAlt: "Technician checking heating system",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Rated 5/5 stars by local clients"
    />
  </div>

  <div id="trust" data-section="trust">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100%",
          description: "Licensed & Insured",
        },
        {
          id: "m2",
          value: "24/7",
          description: "Emergency Dispatch",
        },
        {
          id: "m3",
          value: "5-Star",
          description: "Customer Rated",
        },
        {
          id: "m4",
          value: "Same-Day",
          description: "Reliable Service",
        },
      ]}
      title="Trusted Excellence"
      description="Delivering premium care 24/7 with a satisfaction guarantee."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Comprehensive Plumbing Services"
      description="From emergency repairs to luxury bathroom upgrades, EliteFlow handles it all with professional precision."
      accordionItems={[
        {
          id: "s1",
          title: "Emergency Plumbing",
          content: "Immediate dispatch 24/7 for all urgent plumbing concerns.",
        },
        {
          id: "s2",
          title: "Leak Detection",
          content: "Advanced electronic leak detection to prevent costly water damage.",
        },
        {
          id: "s3",
          title: "Drain Cleaning",
          content: "Professional-grade drain clearing for every household system.",
        },
        {
          id: "s4",
          title: "Water Heaters",
          content: "Expert installation and servicing for all modern water heater systems.",
        },
        {
          id: "s5",
          title: "Commercial Plumbing",
          content: "Full-scale plumbing solutions for businesses and luxury properties.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990734.jpg?_wi=1"
      imageAlt="Professional plumbing work"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="why-choose" data-section="why-choose">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="The EliteFlow Difference"
      description="We don't just fix pipes; we provide peace of mind."
      accordionItems={[
        {
          id: "w1",
          title: "Transparent Pricing",
          content: "Honest quotes before any work begins.",
        },
        {
          id: "w2",
          title: "Certified Experts",
          content: "Licensed, background-checked elite technicians.",
        },
        {
          id: "w3",
          title: "Premium Materials",
          content: "Long-lasting, high-end components only.",
        },
        {
          id: "w4",
          title: "Warranty Backed",
          content: "Guaranteed quality on every single project.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/plumber-repair-experienced-attentive-middleaged-man-examining-bottom-kitchen-sink_259150-58266.jpg"
      imageAlt="Certified plumbing tools"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "James Anderson",
          date: "Oct 2023",
          title: "Luxury Homeowner",
          quote: "EliteFlow solved my emergency leak within an hour. Incredible service.",
          tag: "Emergency",
          avatarSrc: "http://img.b2bpic.net/free-photo/front-view-mature-woman-bathrobe-holding-tablet_23-2148419299.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/male-jeweler-working-shop_23-2150914162.jpg?_wi=2",
          imageAlt: "happy customer portrait",
        },
        {
          id: "t2",
          name: "Sarah Miller",
          date: "Sep 2023",
          title: "Kitchen Reno",
          quote: "The install was perfect. Very professional and tidy team.",
          tag: "Install",
          avatarSrc: "http://img.b2bpic.net/free-photo/man-showing-new-home-his-surprised-happy-girlfriend_74855-10259.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/nature-kitchen-flow-open-closeup_1203-5200.jpg?_wi=2",
          imageAlt: "happy customer portrait",
        },
        {
          id: "t3",
          name: "Robert Smith",
          date: "Aug 2023",
          title: "Business Owner",
          quote: "Top-tier commercial work. Reliable and fast.",
          tag: "Commercial",
          avatarSrc: "http://img.b2bpic.net/free-photo/long-distance-relationship-partners-meeting_23-2149338627.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-working-as-plumber_23-2150746298.jpg?_wi=1",
          imageAlt: "happy customer portrait",
        },
        {
          id: "t4",
          name: "Linda White",
          date: "Jul 2023",
          title: "Property Manager",
          quote: "Always consistent and high quality. EliteFlow is my go-to.",
          tag: "Service",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-happy-cute-africanamerican-girl-smiling-pleased-showing-thumbsup-approval-lik_1258-149049.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/ceramic-house-porcelain-tub-modern_1203-4903.jpg?_wi=1",
          imageAlt: "happy customer portrait",
        },
        {
          id: "t5",
          name: "Mark Wilson",
          date: "Jun 2023",
          title: "Homeowner",
          quote: "Transparent pricing, no hidden fees, premium work.",
          tag: "Repair",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-woman-point-finger-you_93675-135553.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990734.jpg?_wi=2",
          imageAlt: "happy customer portrait",
        },
      ]}
      title="What Our Clients Say"
      description="Trusted by hundreds of homeowners for their premium property plumbing."
    />
  </div>

  <div id="about" data-section="about">
      <TeamCardTen
      useInvertedBackground={true}
      title="Our Expert Team"
      tag="Locally Trusted Experts"
      members={[
        {
          id: "m1",
          name: "David Flow",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-working-as-plumber_23-2150746298.jpg?_wi=2",
          imageAlt: "Technician",
        },
        {
          id: "m2",
          name: "Mike Elite",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-group-engineers-corporate-managers-standing-factory-looking-camera_637285-4148.jpg",
          imageAlt: "Technician",
        },
        {
          id: "m3",
          name: "Steve Pipes",
          imageSrc: "http://img.b2bpic.net/free-photo/sad-female-carpenter-holds-screwdriver-wears-tool-belt-waist-stand-handyman-with-shocked-expression_273609-8780.jpg",
          imageAlt: "Technician",
        },
        {
          id: "m4",
          name: "John Fix",
          imageSrc: "http://img.b2bpic.net/free-photo/male-female-workers-wearing-work-clothes_273609-11330.jpg",
          imageAlt: "Technician",
        },
      ]}
      memberVariant="card"
      membersAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you handle emergency plumbing?",
          content: "Yes, we offer 24/7 emergency services for all plumbing needs.",
        },
        {
          id: "f2",
          title: "Are your plumbers licensed?",
          content: "Absolutely. All technicians are fully licensed, insured, and experienced.",
        },
        {
          id: "f3",
          title: "What service areas do you cover?",
          content: "We serve the entire metro area and surrounding luxury neighborhoods.",
        },
      ]}
      title="Common Questions"
      description="Find answers to our most popular service inquiries."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="cta-banner" data-section="cta-banner">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "24/7 Priority Emergency Support",
          price: "Request",
          imageSrc: "http://img.b2bpic.net/free-photo/man-by-truck-guy-delivery-uniform-man-with-clipboard_1157-46192.jpg",
        },
        {
          id: "p2",
          name: "Same-Day Professional Dispatch",
          price: "Request",
          imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721552.jpg",
        },
        {
          id: "p3",
          name: "Luxury Home Plumbing Service",
          price: "Request",
          imageSrc: "http://img.b2bpic.net/free-photo/plumbing-tap-bathroom-equipment-closeup_1203-4435.jpg",
        },
        {
          id: "p4",
          name: "Drain Cleaning & Maintenance",
          price: "Request",
          imageSrc: "http://img.b2bpic.net/free-photo/plumber-assembling-pipe_1098-17772.jpg",
        },
        {
          id: "p5",
          name: "Water Heater Replacement",
          price: "Request",
          imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721529.jpg",
        },
        {
          id: "p6",
          name: "Full-Service Leak Detection",
          price: "Request",
          imageSrc: "http://img.b2bpic.net/free-photo/white-porcelain-sink-with-towels_1203-1318.jpg",
        },
      ]}
      title="Need Immediate Help?"
      description="Our team is standing by to resolve your plumbing issues immediately."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Schedule Your Service"
      description="Get in touch for a free, no-obligation quote today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Full Name",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone Number",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      multiSelect={{
        name: "service",
        label: "Select Service",
        options: [
          "Emergency Repair",
          "Installation",
          "Maintenance",
          "Consultation",
        ],
      }}
      textarea={{
        name: "message",
        placeholder: "How can we help you?",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/ceramic-house-porcelain-tub-modern_1203-4903.jpg?_wi=2"
      imageAlt="Contact us plumbing help"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="EliteFlow Plumbing"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
