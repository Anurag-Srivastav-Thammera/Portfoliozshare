import { useState, useEffect, useRef } from "react";

const certifications = [
  {
    image: "https://res.cloudinary.com/dvlgixtg8/image/upload/v1718902525/zbeomxgkxnxeqtfb0ohr.png",
    link: "https://www.credly.com/badges/97a889b4-6069-4118-9b29-3f7de7a3cc23",
    title: "Google Cloud Data Analytics Certificate"
  },
  {
    image: "https://anuragsrivatsav.netlify.app/oci-removebg-preview.png",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=B10032C2F707BD514D547D772A9983B3BBAE0554318278F137B99606886BC7FC",
    title: "Oracle Generative AI Certified Professional"
  },
  {
    image: "https://learn.microsoft.com/media/learn/certification/badges/microsoft-certified-fundamentals-badge.svg",
    link: "https://learn.microsoft.com/en-us/users/anuragsrivatsav-6772/credentials/b42af8fa0151a887?ref=https%3A%2F%2Fwww.linkedin.com%2F",
    title: "microsoft Azure AI Fundamentals"
  },
  {
    image: "https://templates.images.credential.net/16589346213183572350230433330388.png",
    link: "https://www.credential.net/d81c83e2-673f-475f-a6dc-bf5ffafc81b7#acc.mOb1Uqjo",
    title: "TensorFlow Developer Certificate"
  },
  {
    image: "https://images.credly.com/images/9819ade4-8c28-4f2e-8c19-eac82857b71f/1072-21_Oracle_Cloud_Infrastructure_Architect.png",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=B10032C2F707BD514D547D772A9983B33C5B29DDB470072B0A3CDB447E72BBE0",
    title: "Oracle Certified Architect Associate"
  },
  {
    image: "https://images.credly.com/size/680x680/images/ea3eec65-ddad-4242-9c59-1defac0fa2d9/image.png",
    link: "https://www.credly.com/badges/2e2258c6-8d4b-4be0-ba97-8dfaea5f5116",
    title: "Google AI Essentials"
  },
  {
    image: "https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/116606363",
    link: "https://certificates.automationanywhere.com/a02047c5-a380-4ebb-a15e-44da8fd0a097#acc.4LFjiexG",
    title: "Advanced Automation Certification Professional"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/2/25/Harvard_University_shield.png",
    link: "https://certificates.cs50.io/c54c3ae3-1816-42b1-b3db-316da4b49055.pdf",
    title: "CS50s Intro to Programming with Python: Harvard University"
  },
  {
    image: "https://images.credly.com/size/680x680/images/14744318-8d6a-49c3-971d-6a4a0f524925/Certification_Designer_Core.png",
    link: "https://community.alteryx.com/t5/badges/userbadgespage/user-id/605893/page/1",
    title: "Alteryx Designer Core Certification"
  },
  {
    image: "https://cdn-icons-png.freepik.com/512/5969/5969147.png",
    link: "https://courses.etrain.skillsnetwork.site/certificates/8a07367606c641cfa29e468a11de8179",
    title: "No SQL - MongoDB"
  },
  {
    image: "https://res.cloudinary.com/dvlgixtg8/image/upload/v1738738864/bhthtyglusmombge8a07.svg",
    link: "https://www.skills.google/public_profiles/af9d1c52-af78-4f77-8e27-47f02007a0d9",
    title: "Google_Cloud skills boost"
  },
  {
    image: "https://staging.svgrepo.com/show/331488/mongodb.svg",
    link: "https://courses.etrain.skillsnetwork.site/certificates/8a07367606c641cfa29e468a11de8179",
    title: "MongoDB"
  },
];

export const Certifications = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden">
      {/* Background Elements */}
      {/* <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "6s" }} />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "7s", animationDelay: "2s" }} />
      </div> */}

      {/* Subtle Grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-4xl md:text-6xl font-extralight italic text-white mb-6 tracking-tight">
            Certifications & Achievements
          </h2>
          <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto mb-8">
            Professional credentials that validate my expertise
          </p>
          <div className="flex items-center justify-center">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <a
              key={index}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative transition-all duration-1000 hover:scale-110 overflow-hidden rounded-lg"
              style={{
                transitionDelay: `${index * 100}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)"
              }}
            >
              {/* Glow Effect on Hover */}
              {/* <div className="absolute -inset-2 bg-amber-500/20 rounded-lg opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" /> */}

              {/* Image */}
              <div className="relative w-full h-40 md:h-44 lg:h-36 overflow-hidden rounded-lg">
                <img
                  src={cert.image}
                  alt={cert.title ?? `Certification ${index + 1}`}
                  className="w-full h-full object-contain opacity-70 group-hover:opacity-100 transition-all duration-300"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
