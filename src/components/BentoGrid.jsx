import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaArrowRight, FaLock } from 'react-icons/fa';

const BentoGrid = ({ projects }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => {
                // Feature the first project across 2 columns on large screens if desired
                const isFeatured = index === 0;
                const colSpan = isFeatured ? 'md:col-span-2' : 'md:col-span-1';

                return (
                    <motion.div
                        key={project.id}
                        className={`${colSpan} group flex flex-col rounded-2xl bg-[#0e1626]/80 border border-white/10 hover:border-secondary/40 transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden`}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25), ease: "easeOut" }}
                    >
                        {/* Browser / App Window Showcase Header */}
                        <div className="bg-[#090d16] px-4 py-2.5 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center space-x-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80 inline-block"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80 inline-block"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80 inline-block"></span>
                            </div>
                            <span className="text-[11px] font-mono text-gray-500 truncate max-w-[200px] px-2">
                                {project.liveDemo ? project.liveDemo.replace(/^https?:\/\//, '') : `${project.id}.app`}
                            </span>
                            <div className="flex items-center space-x-2">
                                {project.github ? (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-400 hover:text-secondary transition-colors"
                                        title="View Source Code"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <FaGithub size={13} />
                                    </a>
                                ) : (
                                    <span className="text-gray-600" title="Private Repository">
                                        <FaLock size={11} />
                                    </span>
                                )}
                                {project.liveDemo && (
                                    <a
                                        href={project.liveDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-400 hover:text-secondary transition-colors"
                                        title="Open Live Preview"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <FaExternalLinkAlt size={11} />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Screenshot Preview Container (Clean, Non-zoomed presentation) */}
                        <a
                            href={`/projects/${project.id}`}
                            className="block relative overflow-hidden bg-[#060a12] p-3 group-hover:bg-[#070d18] transition-colors"
                        >
                            <div className={`w-full ${isFeatured ? 'h-64 sm:h-72' : 'h-52'} rounded-lg overflow-hidden border border-white/5 bg-[#03060a] flex items-center justify-center relative`}>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-contain object-top transition-transform duration-500 group-hover:scale-[1.02]"
                                />
                                {/* Subtle vignette */}
                                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0e1626]/40 via-transparent to-transparent" />
                            </div>
                        </a>

                        {/* Project Details Content */}
                        <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between bg-gradient-to-b from-transparent to-[#0a101d]/60">
                            <div>
                                <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-secondary transition-colors line-clamp-1">
                                    <a href={`/projects/${project.id}`}>
                                        {project.title}
                                    </a>
                                </h3>

                                <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                            </div>

                            <div>
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {project.technologies.slice(0, 3).map((tech, i) => (
                                        <span
                                            key={i}
                                            className="text-xs font-mono px-2 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                    {project.technologies.length > 3 && (
                                        <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-gray-400">
                                            +{project.technologies.length - 3}
                                        </span>
                                    )}
                                </div>

                                <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                                    <a
                                        href={`/projects/${project.id}`}
                                        className="inline-flex items-center text-xs font-semibold text-secondary hover:text-white transition-colors"
                                    >
                                        Case Study <FaArrowRight className="ml-1.5 text-[10px]" />
                                    </a>

                                    {project.liveDemo && (
                                        <a
                                            href={project.liveDemo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs font-medium text-gray-400 hover:text-secondary transition-colors inline-flex items-center gap-1"
                                        >
                                            Visit Live <FaExternalLinkAlt size={10} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
};

export default BentoGrid;
