"use client";

import { motion } from "framer-motion";
import { FaLinkedin, FaEdit, FaTrashAlt, FaUserCircle, FaGithub, FaTwitter } from "react-icons/fa";

interface TeamMember {
    id: number;
    name: string;
    role: string;
    department: string;
    bio: string;
    photo_url: string;
    linkedin: string;
}

interface TeamCardProps {
    member: TeamMember;
    onEdit: (member: TeamMember) => void;
    onDelete: (id: number) => void;
}

export default function TeamCard({ member, onEdit, onDelete }: TeamCardProps) {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="group relative bg-white dark:bg-white/5 backdrop-blur-sm border border-gray-200 dark:border-white/10 rounded-[2.5rem] p-6 sm:p-8 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 dark:hover:shadow-indigo-500/20 flex flex-col items-center"
        >

            <div className="relative w-32 h-32 mb-8 group-hover:scale-105 transition-transform duration-500">
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-gray-900 bg-gray-100 dark:bg-gray-800">
                    {member.photo_url ? (
                        <img
                            src={member.photo_url}
                            alt={member.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-indigo-50 dark:bg-indigo-900/30 text-indigo-500 dark:text-indigo-400">
                            <FaUserCircle size={64} />
                        </div>
                    )}
                </div>
            </div>

            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex gap-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-all duration-300 lg:translate-y-2 group-hover:translate-y-0">
                <button
                    onClick={() => onEdit(member)}
                    className="p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-xl text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-md hover:scale-110 transition-all"
                    title="Edit member"
                >
                    <FaEdit size={14} />
                </button>
                <button
                    onClick={() => onDelete(member.id)}
                    className="p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-xl text-gray-600 dark:text-gray-300 hover:text-red-500 shadow-md hover:scale-110 transition-all"
                    title="Delete member"
                >
                    <FaTrashAlt size={14} />
                </button>
            </div>

            <h3 className="text-2xl font-bold text-foreground mb-1 group-hover:text-indigo-600 transition-colors">
                {member.name}
            </h3>
            <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm tracking-wider uppercase mb-1 text-center font-mono">
                {member.role}
            </p>
            <span className="px-2 py-0.5 bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400 text-[10px] font-bold rounded-md uppercase tracking-tight mb-4 border border-gray-200 dark:border-white/5">
                {member.department}
            </span>

            <p className="text-gray-600 dark:text-gray-400 text-center text-sm leading-relaxed mb-8 line-clamp-3">
                {member.bio}
            </p>

            {/* Social Links */}
            <div className="mt-auto flex gap-6">
                <a
                    href={member.linkedin || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:scale-125"
                >
                    <FaLinkedin size={20} />
                </a>
                <a
                    href="#"
                    className="text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:scale-125"
                >
                    <FaGithub size={20} />
                </a>
                <a
                    href="#"
                    className="text-gray-400 dark:text-gray-500 hover:text-sky-500 transition-all hover:scale-125"
                >
                    <FaTwitter size={20} />
                </a>
            </div>
        </motion.div>
    );
}