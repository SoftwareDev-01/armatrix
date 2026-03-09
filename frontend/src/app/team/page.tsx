"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import { getTeam, createMember, updateMember, deleteMember } from "@/services/api";
import TeamCard from "@/components/TeamCard";
import { TeamCardSkeleton } from "@/components/Skeleton";
import MemberModal from "@/components/MemberModal";

interface TeamMember {
    id: number;
    name: string;
    role: string;
    department: string;
    bio: string;
    photo_url: string;
    linkedin: string;
}

export default function TeamPage() {
    const [team, setTeam] = useState<TeamMember[]>([]);
    const [filteredTeam, setFilteredTeam] = useState<TeamMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedDept, setSelectedDept] = useState("All");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMember, setEditingMember] = useState<TeamMember | null>(null);

    const fetchTeam = () => {
        setLoading(true);
        getTeam()
            .then((res) => {
                setTeam(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching team:", err);
                setError("Unable to connect to the backend. Please ensure the server is running on localhost:8000.");
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchTeam();
    }, []);

    useEffect(() => {
        let result = team;

        if (selectedDept !== "All") {
            result = result.filter(m => m.department === selectedDept);
        }

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            result = result.filter(m =>
                m.name.toLowerCase().includes(q) ||
                m.role.toLowerCase().includes(q)
            );
        }

        setFilteredTeam(result);
    }, [team, searchQuery, selectedDept]);

    const handleCreateOrUpdate = async (data: any) => {
        try {
            if (editingMember) {
                await updateMember(editingMember.id, data);
            } else {
                await createMember(data);
            }
            setIsModalOpen(false);
            setEditingMember(null);
            fetchTeam();
        } catch (err) {
            alert("Failed to save member. Check console for details.");
            console.error(err);
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm("Are you sure you want to delete this team member?")) {
            try {
                await deleteMember(id);
                fetchTeam();
            } catch (err) {
                alert("Failed to delete member.");
                console.error(err);
            }
        }
    };

    const openAddModal = () => {
        setEditingMember(null);
        setIsModalOpen(true);
    };

    const openEditModal = (member: TeamMember) => {
        setEditingMember(member);
        setIsModalOpen(true);
    };

    return (
        <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300 selection:bg-indigo-500/30">
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 dark:bg-indigo-600/10 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.05, 0.15, 0.05],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-600/20 dark:bg-purple-600/10 rounded-full blur-[120px]"
                />
            </div>

            <section className="relative z-10 pt-32 pb-16 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="mb-8 flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-white/5 border border-indigo-100 dark:border-white/10 backdrop-blur-md text-[10px] font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 w-fit mx-auto">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                        </span>
                        Our Collective
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight leading-[1.1]">
                        Next Generation <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                            Visionaries.
                        </span>
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
                        Meet with team members who played a key role in driving the company's growth.
                    </p>

                    <button
                        onClick={openAddModal}
                        className="group relative flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all text-lg shadow-xl shadow-indigo-600/20 mx-auto"
                    >
                        <FaPlus className="group-hover:rotate-90 transition-transform duration-300" /> Add Team Member
                    </button>
                </motion.div>
            </section>

            <section className="sticky top-20 z-30 bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl border-y border-gray-100 dark:border-white/5 py-6 px-6 transition-all">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div className="relative w-full md:max-w-md">
                        <input
                            type="text"
                            placeholder="Search by name or role..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-gray-900 dark:text-white"
                        />
                        <svg
                            className="absolute left-4 top-3.5 h-5 w-5 text-gray-400"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>

                    <div className="flex gap-2 p-1 bg-gray-50/50 dark:bg-white/5 rounded-2xl overflow-x-auto max-w-full hide-scrollbar border border-gray-200 dark:border-white/10">
                        {["All", "Engineering", "Design", "Marketing", "Operations"].map((dept) => (
                            <button
                                key={dept}
                                onClick={() => setSelectedDept(dept)}
                                className={`px-5 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${selectedDept === dept
                                    ? "bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-sm"
                                    : "text-gray-500 hover:text-gray-900 dark:hover:text-white"
                                    }`}
                            >
                                {dept}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative z-10 pt-20 pb-40 px-6 max-w-7xl mx-auto">
                {error ? (
                    <div className="text-center p-12 bg-red-50 dark:bg-red-500/10 rounded-3xl border border-red-100 dark:border-red-500/20 italic text-red-600 dark:text-red-400">
                        {error}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {loading ? (
                            [...Array(6)].map((_, i) => <TeamCardSkeleton key={i} />)
                        ) : filteredTeam.length === 0 ? (
                            <div className="col-span-full text-center py-20 bg-gray-50/50 dark:bg-white/5 rounded-3xl border border-dashed border-gray-200 dark:border-white/10">
                                <p className="text-gray-500 mb-4">No team members match your filters.</p>
                                <button
                                    onClick={() => { setSearchQuery(""); setSelectedDept("All"); }}
                                    className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        ) : (
                            filteredTeam.map((member, index) => (
                                <motion.div
                                    key={member.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <TeamCard
                                        member={member}
                                        onEdit={openEditModal}
                                        onDelete={handleDelete}
                                    />
                                </motion.div>
                            ))
                        )}
                    </div>
                )}
            </section>

            <MemberModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                initialData={editingMember}
                onSave={handleCreateOrUpdate}
            />

            <footer className="relative z-10 py-12 border-t border-gray-100 dark:border-white/10 text-center text-gray-400 text-sm">
                &copy; 2024 TeamSync Inc. All rights reserved.
            </footer>
        </div>
    );
}