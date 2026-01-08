import { motion } from "framer-motion";
import Clock from "./components/Clock";

const App = () => {
  return (
    <main className="min-h-screen font-sans">
      
      {/* 🎬 Animated Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-md text-white py-3 text-center font-bold tracking-wide"
      >
        ⏰ Harsh Smart Clock
      </motion.header>

      {/* Content */}
      <div className="pt-16">
        <Clock />
      </div>

      {/* 🎬 Animated Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className="fixed bottom-0 w-full text-center text-xs text-white/70 py-2"
      >
        © {new Date().getFullYear()} Harsh
      </motion.footer>

    </main>
  );
};

export default App;
