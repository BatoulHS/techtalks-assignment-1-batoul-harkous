import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="py-6 text-center bg-[#223ebb] text-[#f5f5f5]">
      <div className="mx-auto max-w-3xl px-4">
        <p className="m-0 text-sm">
          Built with community in mind. © {new Date().getFullYear()} Developer
          Community.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
