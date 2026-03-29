import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      <h1 className="text-4xl font-bold mb-8">About <span className="orange-text">SkillStreet</span></h1>
      <div className="prose prose-invert lg:prose-xl text-gray-400">
        <p className="mb-6">
          SkillStreet is an immersive career ecosystem designed to inspire, inform, and innovate. We bridge the gap between potential and performance by providing a platform where students can tackle real-world challenges posed by startups.
        </p>
        <p className="mb-6">
          Our mission is to redefine the learning path. We believe that true mastery comes from doing, not just studying theory. Through our platform, students build a "Proof of Skills" portfolio that is far more valuable than any traditional resume.
        </p>
        <h2 className="text-2xl font-bold text-white mt-12 mb-6">Our Vision</h2>
        <p className="mb-6">
          To become the world's leading talent development engine, where every learner has the opportunity to prove their worth through high-impact work and every startup can find the innovators they need to scale.
        </p>
      </div>
    </div>
  );
};

export default About;
