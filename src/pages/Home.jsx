import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { FaRecycle, FaTree, FaUsers, FaChartLine } from "react-icons/fa";
import { MdWaterDrop, MdLocalShipping, MdConstruction } from "react-icons/md";
import { BiSolidTrafficBarrier } from "react-icons/bi";
import { Link } from "react-router";
import toast from "react-hot-toast";
import LoadingSpinner from "../components/LoadingSpinner/LoadingSpinner";
import LatestIssueCard from "../components/LatestIssueCard";

const Home = () => {
  const [allIssues, setAllIssues] = useState([]);
  const [resolvedIssues, setResolvedIssues] = useState([]);
  const [latestIssues, setLatestIssues] = useState([]);
  const [loadingLatestIssues, setLoadingLatestIssues] = useState(true);

  // const [loadingIssues, setLoadingIssues] = useState(true);

  useEffect(() => {
    fetch("https://community-cleanliness-server-gold.vercel.app/all-issues")
      .then((res) => res.json())
      .then((data) => {
        setAllIssues(data);
        // setLoadingIssues(false);
      });
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/resolved/issues")
      .then((res) => res.json())
      .then((data) => {
        setResolvedIssues(data);
      });
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/latest-issues")
      .then((res) => res.json())
      .then((data) => {
        setLatestIssues(data);
        setLoadingLatestIssues(false);
      });
  }, []);

  const getActiveUsers = () => {
    const duplicateEmails = allIssues.map((issue) => issue.email);
    const emails = [...new Set(duplicateEmails)];
    return emails;
  };

  const activeCitizens = getActiveUsers();
  console.log(activeCitizens);

  const categories = [
    {
      icon: <FaRecycle size={32} />,
      name: "Garbage Buildup",
      color: "text-primary",
    },
    {
      icon: <MdWaterDrop size={32} />,
      name: "Waterlogging",
      color: "text-info",
    },
    {
      icon: <MdConstruction size={32} />,
      name: "Broken Footpath",
      color: "text-warning",
    },
    {
      icon: <MdLocalShipping size={32} />,
      name: "Illegal Dumping",
      color: "text-error",
    },
    {
      icon: <BiSolidTrafficBarrier size={32} />,
      name: "Road Damage",
      color: "text-secondary",
    },
    { icon: <FaTree size={32} />, name: "Tree Cutting", color: "text-success" },
  ];

  const stats = [
    { number: allIssues.length, label: "Issues Reported" },
    { number: resolvedIssues.length, label: "Issues Resolved" },
    { number: activeCitizens.length, label: "Active Citizens" },
    { number: "25", label: "Partner Organizations" },
  ];

  const features = [
    {
      title: "Report Issues",
      description:
        "Easily report environmental issues in your community with photos and location",
      icon: "📍",
    },
    {
      title: "Track Progress",
      description:
        "Monitor the status of reported issues and see real-time updates",
      icon: "📊",
    },
    {
      title: "Community Action",
      description:
        "Join cleanup drives and contribute to making your city cleaner",
      icon: "🤝",
    },
  ];

  const testimonials = [
    {
      name: "Rahima Begum",
      role: "Local Resident",
      text: "Thanks to this platform, the garbage issue in our area was resolved within a week!",
      avatar: "👩",
    },
    {
      name: "Karim Ahmed",
      role: "Community Leader",
      text: "A wonderful initiative that brings citizens and authorities together effectively.",
      avatar: "👨",
    },
    {
      name: "Fatima Rahman",
      role: "Environmental Activist",
      text: "This platform has made it so much easier to organize cleanup drives in our neighborhood.",
      avatar: "👩‍💼",
    },
  ];

  const partners = [
    {
      img: "https://thejunkpirates.com/wp-content/uploads/2022/12/junk-pirates-logo.png",
    },
    {
      img: "https://www.fixlocal.org.za/assets/svg/logo.svg",
    },
    {
      img: "https://cdn-ilchjnp.nitrocdn.com/NVdqQJeqhxNMCXhwkeJoxnIQlbpFeLKF/assets/images/optimized/rev-616f474/www.earthday.org/wp-content/uploads/2023/10/edoiconlogo.png",
    },
    {
      img: "https://kab.org/wp-content/uploads/2024/09/KAB_Horizontal_Green-7.png",
    },
    {
      img: "https://www.cleanup.org.au/wp-content/uploads/2025/09/logo.svg",
    },
  ];

  return (
    <div className="min-h-screen ">
      {/* Hero Section with Carousel */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <Swiper
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          pagination={{ clickable: true }}
          modules={[Pagination, Autoplay]}
          className="h-full"
        >
          <SwiperSlide>
            <div
              className="relative h-full bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/img2.jpg")`,
              }}
            >
              <div className="flex flex-col items-center justify-center h-full text-center text-white px-4">
                <Link to="/add-issue">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4">
                    Make Your Voice Heard
                  </h1>
                </Link>
                <p className="text-lg md:text-xl mb-6">
                  Every report counts towards a cleaner environment
                </p>

                <Link to="/register">
                  <button className="btn btn-accent btn-lg">Get Started</button>
                </Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div
              className="relative h-full bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/img3.jpg")`,
              }}
            >
              <div className="flex flex-col items-center justify-center h-full text-center text-white px-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                  Community Powered Action
                </h1>
                <p className="text-lg md:text-xl mb-6">
                  Join thousands of citizens creating positive change
                </p>

                <Link to="/register">
                  <button className="btn btn-accent btn-lg">
                    Join Community
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div
              className="relative h-full bg-cover bg-center"
              // We use inline style here to add the image AND a dark overlay in one line.
              // This keeps your HTML structure exactly the same.
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url("/img1.jpg")`,
              }}
            >
              <div className="flex flex-col items-center justify-center h-full text-center text-white px-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                  Join The Clean Movement
                </h1>
                <p className="text-lg md:text-xl mb-6">
                  Report issues, track progress, build a cleaner city together
                </p>
                <Link to="/add-issue">
                  <button className="btn btn-accent btn-lg">
                    Report an Issue
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-base-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between flex-wrap gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <h3 className="text-3xl md:text-4xl font-bold text-primary">
                  {stat.number}
                </h3>
                <p className="text-base-content/70 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-base-200">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How It <span className="text-primary">Works</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-base-100 p-6 rounded-sm text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-base-content/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Report By Category */}
      <section className="py-16 bg-base-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Report By <span className="text-primary">Category</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-base-200 p-6 rounded-sm text-center hover:shadow-sm transition-shadow cursor-pointer md:w-auto"
              >
                <div className={`${category.color} mb-3 flex justify-center`}>
                  {category.icon}
                </div>
                <p className="font-semibold text-sm">{category.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg mb-8">
            Join thousands of citizens working together to create a cleaner,
            healthier environment
          </p>
          <Link to="/add-issue">
            <button className="btn btn-accent btn-lg">
              Report Your First Issue
            </button>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-base-200">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            What People <span className="text-primary">Say</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-base-100 p-6 rounded-sm">
                <div className="text-4xl mb-4">{testimonial.avatar}</div>
                <p className="text-base-content/80 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-base-content/60">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Complaints Section - Placeholder for your component */}
      <section className="py-16 bg-base-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Recent <span className="text-primary">Complaints</span>
          </h2>
          <div className="text-center text-base-content/60">
            {/* Your LatestIssueCards component goes here */}
            {loadingLatestIssues ? (
              <div className="w-full flex justify-center items-center">
                <LoadingSpinner></LoadingSpinner>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {latestIssues.map((issue) => (
                  <LatestIssueCard issue={issue}></LatestIssueCard>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-base-200">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Our <span className="text-success">Impact</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-4">
                Creating Real Change
              </h3>
              <p className="text-base-content/70 mb-4">
                Through community collaboration and government partnership,
                we're transforming how environmental issues are addressed in our
                cities.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span> 74% issue resolution
                  rate
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span> Average 7-day response
                  time
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span> 50+ cleanup drives
                  organized
                </li>
              </ul>
            </div>
            <div className="bg-base-100 p-8 rounded-sm">
              <div className="text-6xl text-primary mb-4 text-center">🌱</div>
              <p className="text-center text-base-content/70">
                Together, we're building cleaner, healthier communities for
                everyone
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-base-100">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <div className="space-y-4">
            <div className="collapse collapse-plus bg-base-200">
              <input type="radio" name="faq" defaultChecked />
              <div className="collapse-title text-lg font-medium">
                How do I report an issue?
              </div>
              <div className="collapse-content">
                <p className="text-base-content/70">
                  Simply click "Add Issue" in the navigation menu, fill in the
                  details with photos and location, and submit. You'll receive
                  updates as the issue is addressed.
                </p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200">
              <input type="radio" name="faq" />
              <div className="collapse-title text-lg font-medium">
                How long does it take to resolve issues?
              </div>
              <div className="collapse-content">
                <p className="text-base-content/70">
                  Resolution time varies by issue type and severity. On average,
                  issues are addressed within 7-14 days. You can track progress
                  in real-time.
                </p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200">
              <input type="radio" name="faq" />
              <div className="collapse-title text-lg font-medium">
                Can I volunteer for cleanup drives?
              </div>
              <div className="collapse-content">
                <p className="text-base-content/70">
                  Yes! Check the "My Contribution" section to see upcoming
                  cleanup drives and volunteer opportunities in your area.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-base-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Our <span className="text-primary">Partners</span>
          </h2>

          <div className="flex flex-wrap md:justify-between justify-center items-center gap-6">
            {partners.map((p, i) => (
              <div
                key={i}
                className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center"
              >
                <img
                  src={p.img}
                  alt={`Partner ${i + 1}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-secondary text-white">
        <div className="max-w-2xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="mb-8">
            Get weekly updates on community progress and new initiatives
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Subscribed Successfully");
            }}
            className="flex gap-2 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered flex-1 text-base-content"
              required
              defaultValue={"joy@gmail.com"}
            />
            <button className="btn btn-accent">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
