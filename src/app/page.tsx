"use client";
import Image from "next/image";

const Home: React.FC = () => {
  return (
    <div className="bg-gradient-to-b from-blue-100 via-white to-pink-100 min-h-screen">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen text-center px-6">
        <h1 className="text-5xl font-extrabold text-blue-600 drop-shadow-lg">
          Welcome to My Next.js 15 Website 🎉
        </h1>
        <p className="mt-4 text-lg text-gray-700 max-w-2xl">
          This simple website is built with <b>Next.js 15</b>, <b>TypeScript</b> and <b>TailwindCSS</b>. 
          Scroll down to explore more content with colors and styles.
        </p>

        <Image
          src="/ww.jpg" // public folder main apni pic dalna
          alt="Demo Picture"
          width={300}
          height={300}
          className="rounded-2xl shadow-2xl mt-8"
        />
      </section>

      {/* About Section */}
      <section className="bg-blue-500 text-white py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-6">About This Site</h2>
        <p className="max-w-3xl mx-auto text-lg text-center">
          This is a colorful demo page created to practice Next.js 15 with TailwindCSS. 
          It has multiple sections, some bright colors, and enough content to allow scrolling. 
          You can extend it by adding new pages like <b>About</b> or <b>Contact</b>.
        </p>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 text-white py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-10">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6 bg-white text-black rounded-xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2">🚀 Fast</h3>
            <p>Next.js 15 is optimized for performance and speed.</p>
          </div>
          <div className="p-6 bg-white text-black rounded-xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2">🎨 Stylish</h3>
            <p>TailwindCSS helps in creating beautiful designs quickly.</p>
          </div>
          <div className="p-6 bg-white text-black rounded-xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2">⚡ Type-Safe</h3>
            <p>TypeScript gives you safety and reliability in coding.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center">
        <p>© {new Date().getFullYear()} My Next.js Website. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
