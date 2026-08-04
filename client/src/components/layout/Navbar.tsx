const Navbar = () => {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4">
          <div className="flex items-center justify-between">
          <a
  href="#hero"
  className="text-2xl font-semibold text-[#0F0C1B] tracking-tight"
>
Recallify
</a>
  
            <a
              href="#how-it-works"
              className="text-md text-[#6B657D] hover:text-[#0F0C1B] transition-colors"
            >
              How it Works
            </a>
          </div>
        </div>
      </nav>
    );
  };
  
  export default Navbar;