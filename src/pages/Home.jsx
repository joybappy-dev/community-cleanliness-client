import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { FaRecycle, FaTree, FaUsers } from "react-icons/fa";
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

  // Fetch all issues
  useEffect(() => {
    fetch("https://community-cleanliness-server-gold.vercel.app/all-issues?page=1&size=1000")
      .then((res) => res.json())
      .then((data) => {
        setAllIssues(Array.isArray(data.result) ? data.result : []); // <-- FIXED
      })
      .catch((err) => {
        console.error(err);
        setAllIssues([]);
      });
  }, []);

  // Fetch resolved issues
  useEffect(() => {
    fetch("https://community-cleanliness-server-gold.vercel.app/resolved/issues")
      .then((res) => res.json())
      .then((data) => {
        setResolvedIssues(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error(err);
        setResolvedIssues([]);
      });
  }, []);

  // Fetch latest issues
  useEffect(() => {
    fetch("https://community-cleanliness-server-gold.vercel.app/latest-issues")
      .then((res) => res.json())
      .then((data) => {
        setLatestIssues(Array.isArray(data) ? data : []);
        setLoadingLatestIssues(false);
      })
      .catch((err) => {
        console.error(err);
        setLatestIssues([]);
        setLoadingLatestIssues(false);
      });
  }, []);

  const getActiveUsers = () => {
    if (!Array.isArray(allIssues)) return [];
    const duplicateEmails = allIssues.map((issue) => issue.email);
    return [...new Set(duplicateEmails)];
  };

  const activeCitizens = getActiveUsers();

  const categories = [
    { icon: <FaRecycle size={32} />, name: "Garbage Buildup", color: "text-primary" },
    { icon: <MdWaterDrop size={32} />, name: "Waterlogging", color: "text-info" },
    { icon: <MdConstruction size={32} />, name: "Broken Footpath", color: "text-warning" },
    { icon: <MdLocalShipping size={32} />, name: "Illegal Dumping", color: "text-error" },
    { icon: <BiSolidTrafficBarrier size={32} />, name: "Road Damage", color: "text-secondary" },
    { icon: <FaTree size={32} />, name: "Tree Cutting", color: "text-success" },
  ];

  const stats = [
    { number: allIssues.length, label: "Issues Reported" },
    { number: resolvedIssues.length, label: "Issues Resolved" },
    { number: activeCitizens.length, label: "Active Citizens" },
    { number: 25, label: "Partner Organizations" },
  ];

  const features = [
    { title: "Report Issues", description: "Easily report environmental issues in your community with photos and location", icon: "📍" },
    { title: "Track Progress", description: "Monitor the status of reported issues and see real-time updates", icon: "📊" },
    { title: "Community Action", description: "Join cleanup drives and contribute to making your city cleaner", icon: "🤝" },
  ];

  const testimonials = [
    { name: "Rahima Begum", role: "Local Resident", text: "Thanks to this platform, the garbage issue in our area was resolved within a week!", avatar: "👩" },
    { name: "Karim Ahmed", role: "Community Leader", text: "A wonderful initiative that brings citizens and authorities together effectively.", avatar: "👨" },
    { name: "Fatima Rahman", role: "Environmental Activist", text: "This platform has made it so much easier to organize cleanup drives in our neighborhood.", avatar: "👩‍💼" },
  ];

  const partners = [
    { img: "https://thejunkpirates.com/wp-content/uploads/2022/12/junk-pirates-logo.png" },
    { img: "https://www.fixlocal.org.za/assets/svg/logo.svg" },
    { img: "https://cdn-ilchjnp.nitrocdn.com/NVdqQJeqhxNMCXhwkeJoxnIQlbpFeLKF/assets/images/optimized/rev-616f474/www.earthday.org/wp-content/uploads/2023/10/edoiconlogo.png" },
    { img: "https://kab.org/wp-content/uploads/2024/09/KAB_Horizontal_Green-7.png" },
    { img: "https://www.cleanup.org.au/wp-content/uploads/2025/09/logo.svg" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <Swiper autoplay={{ delay: 4000, disableOnInteraction: false }} loop pagination={{ clickable: true }} modules={[Pagination, Autoplay]} className="h-full">
          <SwiperSlide>
            <div className="relative h-full bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("/img2.jpg")` }}>
              <div className="flex flex-col items-center justify-center h-full text-center text-white px-4">
                <Link to="/add-issue"><h1 className="text-4xl md:text-6xl font-bold mb-4">Make Your Voice Heard</h1></Link>
                <p className="text-lg md:text-xl mb-6">Every report counts towards a cleaner environment</p>
                <Link to="/register"><button className="btn btn-accent btn-lg">Get Started</button></Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="relative h-full bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("/img3.jpg")` }}>
              <div className="flex flex-col items-center justify-center h-full text-center text-white px-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">Community Powered Action</h1>
                <p className="text-lg md:text-xl mb-6">Join thousands of citizens creating positive change</p>
                <Link to="/register"><button className="btn btn-accent btn-lg">Join Community</button></Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="relative h-full bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url("/img1.jpg")` }}>
              <div className="flex flex-col items-center justify-center h-full text-center text-white px-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">Join The Clean Movement</h1>
                <p className="text-lg md:text-xl mb-6">Report issues, track progress, build a cleaner city together</p>
                <Link to="/add-issue"><button className="btn btn-accent btn-lg">Report an Issue</button></Link>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* Statistics */}
      <section className="bg-base-100 py-16">
        <div className="max-w-7xl mx-auto px-4 flex justify-between flex-wrap gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-primary">{stat.number}</h3>
              <p className="text-base-content/70 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-base-200">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">How It <span className="text-primary">Works</span></h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-base-100 p-6 rounded-sm text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-base-content/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Complaints */}
      <section className="py-16 bg-base-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Recent <span className="text-primary">Complaints</span></h2>
          {loadingLatestIssues ? (
            <div className="w-full flex justify-center items-center"><LoadingSpinner /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.isArray(latestIssues) && latestIssues.map((issue) => (
                <LatestIssueCard key={issue._id} issue={issue} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
 