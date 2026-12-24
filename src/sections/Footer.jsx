const Footer = () => {
    return (
      <footer className="c-space pt-7 pb-3 border-t border-black-300 flex justify-between items-center flex-wrap gap-5">
        <a className="text-neutral-300" href="#home">Back to top ↑</a>
  
        <div className="flex gap-3">
          <a href="https://github.com/kiranjeet28" target="_blank" rel="noopener noreferrer">
            <div className="social-icon">
              <img src="/assets/github.svg" alt="github" className="w-1/2 h-1/2" />
            </div>
          </a>
          <a href="https://www.linkedin.com/in/kiranjeet28/" target="_blank" rel="noopener noreferrer">
            <div className="social-icon">
              <img src="/assets/LinkedIn.png" alt="LinkedIn" className="w-1/2 h-1/2" />
            </div>
          </a>
          <a href="https://www.instagram.com/k_jeet_x/" target="_blank" rel="noopener noreferrer">
            <div className="social-icon">
              <img src="/assets/instagram.svg" alt="instagram" className="w-1/2 h-1/2" />
            </div>
          </a>
        </div>
  
        <p className="text-white-500">© {new Date().getFullYear()} Kiranjeet Kour. All rights reserved.</p>
      </footer>
    );
  };
  
  export default Footer;
