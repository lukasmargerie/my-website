import React from 'react';
import { motion } from 'framer-motion';
interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  alt: string;
}
const teamMembers: TeamMember[] = [{
  id: 1,
  name: "Amélie Laurent",
  role: "Founder & CEO",
  image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
  alt: "Amélie Laurent, Founder & CEO"
}, {
  id: 2,
  name: "Nikolas Gibbons",
  role: "Engineering Manager",
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  alt: "Nikolas Gibbons, Engineering Manager"
}, {
  id: 3,
  name: "Sienna Hewitt",
  role: "Product Manager",
  image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
  alt: "Sienna Hewitt, Product Manager"
}, {
  id: 4,
  name: "Lily-Rose Chedjou",
  role: "Frontend Developer",
  image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face",
  alt: "Lily-Rose Chedjou, Frontend Developer"
}, {
  id: 5,
  name: "Zahra Christensen",
  role: "Backend Developer",
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
  alt: "Zahra Christensen, Backend Developer"
}, {
  id: 6,
  name: "Caitlyn King",
  role: "Product Designer",
  image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face",
  alt: "Caitlyn King, Product Designer"
}, {
  id: 7,
  name: "Zaid Schwartz",
  role: "UX Researcher",
  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  alt: "Zaid Schwartz, UX Researcher"
}, {
  id: 8,
  name: "Marco Kelly",
  role: "Customer Success",
  image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  alt: "Marco Kelly, Customer Success"
}];
const TeamSection: React.FC = () => {
  return <section className="w-full py-16 px-4 bg-background" data-magicpath-id="0" data-magicpath-path="TeamSection.tsx">
      <div className="max-w-6xl mx-auto" data-magicpath-id="1" data-magicpath-path="TeamSection.tsx">
        {/* Header Section */}
        <div className="text-center mb-16" data-magicpath-id="2" data-magicpath-path="TeamSection.tsx">
          <motion.span className="inline-block px-3 py-1 text-sm font-medium text-primary bg-accent rounded-full mb-4" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5
        }} data-magicpath-id="3" data-magicpath-path="TeamSection.tsx">
            We're hiring!
          </motion.span>
          
          <motion.h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          delay: 0.1
        }} data-magicpath-id="4" data-magicpath-path="TeamSection.tsx">
            Meet our team
          </motion.h2>
          
          <motion.p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }} data-magicpath-id="5" data-magicpath-path="TeamSection.tsx">
            Our philosophy is simple—hire a team of diverse, passionate people and foster a 
            culture that empowers you to do your best work.
          </motion.p>
        </div>

        {/* Team Grid */}
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.5,
        delay: 0.3
      }} data-magicpath-id="6" data-magicpath-path="TeamSection.tsx">
          {teamMembers.map((member, index) => <motion.div key={member.id} className="flex flex-col items-center text-center group" initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          delay: 0.4 + index * 0.1
        }} whileHover={{
          y: -5
        }} data-magicpath-id="7" data-magicpath-path="TeamSection.tsx">
              <div className="relative mb-4 overflow-hidden rounded-full" data-magicpath-id="8" data-magicpath-path="TeamSection.tsx">
                <img src={member.image} alt={member.alt} className="w-24 h-24 md:w-28 md:h-28 object-cover transition-transform duration-300 group-hover:scale-110" data-magicpath-id="9" data-magicpath-path="TeamSection.tsx" />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" data-magicpath-id="10" data-magicpath-path="TeamSection.tsx" />
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-1" data-magicpath-id="11" data-magicpath-path="TeamSection.tsx">
                {member.name}
              </h3>
              
              <p className="text-sm text-primary font-medium" data-magicpath-id="12" data-magicpath-path="TeamSection.tsx">
                {member.role}
              </p>
            </motion.div>)}
        </motion.div>
      </div>
    </section>;
};
export default TeamSection;