"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const WHATSAPP_URL = "https://wa.me/77073274488";

interface TeamMember {
  name: string;
  role: string;
  photo: string;
  featured?: boolean;
}

const teamMembers: TeamMember[] = [
  {
    name: "Джаембаева Татьяна Рауэльевна",
    role: "Директор клиники, врач-терапевт, репродуктолог",
    photo: "/team/Татьяна-Джамбаева.jpg",
    featured: true,
  },
  {
    name: "Ингер Наталья Викторовна",
    role: "Главный врач клиники, врач-терапевт, хирург, онколог",
    photo: "/team/Наталья-Викторовна.jpg",
    featured: true,
  },
  {
    name: "Альбина Мубаризовна",
    role: "Ветеринарный врач",
    photo: "/team/Альбина-Мубаризовна.jpg",
  },
  {
    name: "Алина Спартаковна",
    role: "Ветеринарный врач",
    photo: "/team/Алина-Спартаковна.jpg",
  },
  {
    name: "Анастасия Сергеевна",
    role: "Ветеринарный врач",
    photo: "/team/Анастасия-Сергеевна.jpg",
  },
  {
    name: "Марина Сергеевна",
    role: "Ветеринарный врач",
    photo: "/team/Марина-Сергеевна.jpg",
  },
  {
    name: "Наталья Владимировна",
    role: "Ветеринарный врач",
    photo: "/team/Наталья-Владимировна.jpg",
  },
  {
    name: "Юлия Владимировна",
    role: "Ветеринарный врач",
    photo: "/team/Юлия-Владимировна.jpg",
  },
  {
    name: "Мануэла Сергеевна",
    role: "Ветеринарный врач",
    photo: "/team/Мануэла-Сергеевна.jpg",
  },
  {
    name: "Александр Николаевич",
    role: "Ветеринарный врач",
    photo: "/team/Александр-Николаевич.jpg",
  },
  {
    name: "Виталий Александрович",
    role: "Ветеринарный врач",
    photo: "/team/Виталий-Александрович.jpg",
  },
  {
    name: "Данил Вадимович",
    role: "Ветеринарный врач",
    photo: "/team/Данил-Вадимович.jpg",
  },
  {
    name: "Климентий Климентьевич",
    role: "Ветеринарный врач",
    photo: "/team/Климентий-Климентьевич.jpg",
  },
  {
    name: "Михаил Андреевич",
    role: "Ветеринарный врач",
    photo: "/team/Михаил-Андреевич.jpg",
  },
  {
    name: "Станислав Владимирович",
    role: "Ветеринарный врач",
    photo: "/team/Станислав-Владимирович.jpg",
  },
];

function splitName(fullName: string): { firstLine: string; secondLine: string } {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) return { firstLine: fullName, secondLine: "" };
  return {
    firstLine: parts[0],
    secondLine: parts.slice(1).join(" "),
  };
}

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const { firstLine, secondLine } = splitName(member.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`group relative flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-gray-100 hover:border-ruby/20 hover:shadow-2xl hover:shadow-ruby/10 transition-all duration-500 ${
        member.featured ? "sm:col-span-1" : ""
      }`}
    >
      {/* Photo */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 shrink-0">
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
        />
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Featured badge */}
        {member.featured && (
          <div className="absolute top-4 left-4 bg-ruby text-white text-xs font-bold px-3 py-1.5 rounded-full">
            {member.role.includes("Директор") ? "Директор" : "Главный врач"}
          </div>
        )}

        {/* Hover CTA — text can wrap to two lines so it fits in narrow cards */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full min-h-[2.75rem] bg-white text-charcoal font-semibold text-xs sm:text-sm py-2.5 px-3 rounded-xl hover:bg-ruby hover:text-white transition-colors duration-300 text-center leading-tight"
          >
            Записаться на приём
          </a>
        </div>
      </div>

      {/* Info — compact, no extra gap */}
      <div className="px-4 py-4 flex flex-col min-h-0 text-left">
        <h3 className="font-bold text-charcoal text-[15px] leading-tight">
          <span className="block">{firstLine}</span>
          {secondLine && <span className="block">{secondLine}</span>}
        </h3>
        <p className="text-muted text-sm mt-1 leading-snug">{member.role}</p>
      </div>
    </motion.div>
  );
}

export default function Team() {
  const featured = teamMembers.filter((m) => m.featured);
  const rest = teamMembers.filter((m) => !m.featured);

  return (
    <section id="team" className="py-24 sm:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-ruby font-semibold text-sm tracking-wider uppercase">
            Наша команда
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mt-3">
            Специалисты, которым доверяют
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            Врачи с многолетним опытом и искренней любовью к животным
          </p>
        </motion.div>

        {/* Featured doctors — same height in row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-6 max-w-2xl mx-auto">
          {featured.map((member, i) => (
            <div key={member.name} className="h-full">
              <TeamCard member={member} index={i} />
            </div>
          ))}
        </div>

        {/* Rest of team — 4 per row on large screens, gaps restored */}
        <div className="flex flex-wrap justify-center gap-5 sm:gap-6 content-stretch">
          {rest.map((member, i) => (
            <div
              key={member.name}
              className="w-fit flex"
            >
              <TeamCard member={member} index={i + 2} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
