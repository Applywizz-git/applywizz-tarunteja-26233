import { HiOutlineEnvelope, HiOutlinePhone, HiOutlineMapPin } from "react-icons/hi2";
import { Linkedin } from "lucide-react";

const LINKEDIN = "https://www.linkedin.com/in/tarun-teja-miditana-0167421a2/";

export const ContactSection = () => {
  return (
    <section id="contact" className="px-4 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h2 className="section-heading">Get In Touch</h2>
          <p className="text-metal">Connect through any of the channels below.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 perspective-1000">
          <a href="mailto:tarunteja0713@gmail.com" className="panel bolts p-4 flex flex-col items-center gap-3 card-3d hover:border-primary group">
            <HiOutlineEnvelope className="text-primary icon-3d" size={28} />
            <span className="text-sm text-metal group-hover:text-primary">Email</span>
            <span className="text-[10px] text-metal-dim">tarunteja0713@gmail.com</span>
          </a>
          <a href="tel:+19803277927" className="panel bolts p-4 flex flex-col items-center gap-3 card-3d hover:border-primary group">
            <HiOutlinePhone className="text-primary icon-3d" size={28} />
            <span className="text-sm text-metal group-hover:text-primary">Phone</span>
            <span className="text-[10px] text-metal-dim">+1 (980) 327-7927</span>
          </a>
          <div className="panel bolts p-4 flex flex-col items-center gap-3 card-3d">
            <HiOutlineMapPin className="text-primary icon-3d" size={28} />
            <span className="text-sm text-metal">Location</span>
            <span className="text-[10px] text-metal-dim">Charlotte, NC</span>
          </div>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="panel bolts p-4 flex flex-col items-center gap-3 card-3d hover:border-primary group">
            <Linkedin className="text-primary icon-3d" size={28} />
            <span className="text-sm text-metal group-hover:text-primary">LinkedIn</span>
            <span className="text-[10px] text-metal-dim">tarun-teja-miditana</span>
          </a>
        </div>
      </div>
    </section>
  );
};
