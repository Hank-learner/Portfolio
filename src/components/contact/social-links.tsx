import Link from "next/link";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

import { contactInfo } from "@/data/contact";

export default function SocialLinks() {
  return (
    <div className="flex gap-6">
      <Link
        href={contactInfo.github}
        target="_blank"
      >
        <FaGithub size={28} />
      </Link>

      <Link
        href={contactInfo.linkedin}
        target="_blank"
      >
        <FaLinkedin size={28} />
      </Link>

      <Link
        href={`mailto:${contactInfo.email}`}
      >
        <MdEmail size={28} />
      </Link>
    </div>
  );
}