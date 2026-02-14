import { ResumeData } from "@/types/resume";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { formatters } from "@/lib/validation";

export function ModernTemplate({
    data,
    sectionMargins = {},
    minHeight = '297mm'
}: {
    data: ResumeData,
    sectionMargins?: Record<string, number>,
    minHeight?: string
}) {
    const { personalInfo, experience, education, skills, languages, settings } = data;

    return (
        <div
            className={`w-full flex font-sans text-gray-800 ${settings.font}`}
            style={{ minHeight }}
        >
            {/* Sidebar */}
            <aside
                className="w-[30%] text-white p-8 space-y-8"
                style={{ backgroundColor: settings.themeColor }}
            >
                {personalInfo.photoUrl && (
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white/30">
                        <img
                            src={personalInfo.photoUrl}
                            alt={personalInfo.fullName}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                <div className="space-y-4">
                    <h3 className="uppercase tracking-widest text-sm font-semibold border-b border-white/30 pb-2 mb-4">Kontakt</h3>

                    {personalInfo.email && (
                        <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 text-xs hover:opacity-80 transition-opacity">
                            <Mail className="w-4 h-4 shrink-0" />
                            <span className="break-all">{personalInfo.email}</span>
                        </a>
                    )}
                    {personalInfo.phone && (
                        <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-xs hover:opacity-80 transition-opacity">
                            <Phone className="w-4 h-4 shrink-0" />
                            <span>{personalInfo.phone}</span>
                        </a>
                    )}
                    {personalInfo.address && (
                        <div className="flex items-center gap-2 text-xs">
                            <MapPin className="w-4 h-4 shrink-0" />
                            <span>{personalInfo.address}</span>
                        </div>
                    )}
                    {personalInfo.website && (
                        <a href={formatters.url(personalInfo.website)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs hover:opacity-80 transition-opacity">
                            <Globe className="w-4 h-4 shrink-0" />
                            <span className="break-all">{personalInfo.website}</span>
                        </a>
                    )}
                </div>

                <div
                    id="header-skills"
                    className="space-y-4 resume-section-item"
                    style={{ marginTop: sectionMargins['header-skills'] || 0 }}
                >
                    <h3 className="uppercase tracking-widest text-sm font-semibold border-b border-white/30 pb-2 mb-4">Umiejętności</h3>
                    <ul className="space-y-2">
                        {skills.map((skill, i) => (
                            <li
                                key={i}
                                id={`skill-${i}`}
                                className="text-sm resume-section-item"
                                style={{ marginTop: sectionMargins[`skill-${i}`] || 0 }}
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>

                <div
                    id="header-languages"
                    className="space-y-4 resume-section-item"
                    style={{ marginTop: sectionMargins['header-languages'] || 0 }}
                >
                    <h3 className="uppercase tracking-widest text-sm font-semibold border-b border-white/30 pb-2 mb-4">Języki</h3>
                    <ul className="space-y-2">
                        {languages.map((lang, i) => (
                            <li
                                key={i}
                                id={`lang-${i}`}
                                className="text-sm resume-section-item"
                                style={{ marginTop: sectionMargins[`lang-${i}`] || 0 }}
                            >
                                <span className="font-semibold">{lang.language}</span>
                                <span className="opacity-75 block text-xs">{lang.level}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 space-y-8 bg-white">
                <header>
                    <h1 className="text-4xl font-bold uppercase tracking-tight" style={{ color: settings.themeColor }}>
                        {personalInfo.fullName}
                    </h1>
                    <p className="text-xl text-gray-500 mt-2">{personalInfo.jobTitle}</p>
                </header>

                {personalInfo.summary && (
                    <section className="space-y-3">
                        <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 pb-1" style={{ borderColor: settings.themeColor }}>
                            Podsumowanie
                        </h2>
                        <p className="text-sm leading-relaxed text-gray-600">
                            {personalInfo.summary}
                        </p>
                    </section>
                )}

                {settings.educationFirst ? (
                    <>
                        {education.length > 0 && (
                            <section
                                id="header-education"
                                className="space-y-4 resume-section-item"
                                style={{ marginTop: sectionMargins['header-education'] || 0 }}
                            >
                                <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 pb-1" style={{ borderColor: settings.themeColor }}>
                                    Edukacja
                                </h2>
                                <div className="space-y-4">
                                    {education.map(edu => (
                                        <div
                                            key={edu.id}
                                            id={`edu-${edu.id}`}
                                            className="resume-section-item"
                                            style={{ marginTop: sectionMargins[`edu-${edu.id}`] || 0 }}
                                        >
                                            <h3 className="font-bold text-gray-800">{edu.school}</h3>
                                            <div className="flex justify-between text-sm text-gray-500 mb-1">
                                                <span>{edu.degree}</span>
                                                <span>{edu.startDate} - {edu.endDate}</span>
                                            </div>
                                            <p className="text-sm text-gray-600 whitespace-pre-line">{edu.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                        {experience.length > 0 && (
                            <section
                                id="header-experience"
                                className="space-y-4 resume-section-item"
                                style={{ marginTop: sectionMargins['header-experience'] || 0 }}
                            >
                                <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 pb-1" style={{ borderColor: settings.themeColor }}>
                                    Doświadczenie
                                </h2>
                                <div className="space-y-4">
                                    {experience.map(exp => (
                                        <div
                                            key={exp.id}
                                            id={`exp-${exp.id}`}
                                            className="resume-section-item"
                                            style={{ marginTop: sectionMargins[`exp-${exp.id}`] || 0 }}
                                        >
                                            <h3 className="font-bold text-gray-800">{exp.position}</h3>
                                            <div className="flex justify-between text-sm text-gray-500 mb-1">
                                                <span>{exp.company}</span>
                                                <span>{exp.startDate} - {exp.current ? 'Obecnie' : exp.endDate}</span>
                                            </div>
                                            <p className="text-sm text-gray-600 whitespace-pre-line">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </>
                ) : (
                    <>
                        {experience.length > 0 && (
                            <section
                                id="header-experience"
                                className="space-y-4 resume-section-item"
                                style={{ marginTop: sectionMargins['header-experience'] || 0 }}
                            >
                                <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 pb-1" style={{ borderColor: settings.themeColor }}>
                                    Doświadczenie
                                </h2>
                                <div className="space-y-4">
                                    {experience.map(exp => (
                                        <div
                                            key={exp.id}
                                            id={`exp-${exp.id}`}
                                            className="resume-section-item"
                                            style={{ marginTop: sectionMargins[`exp-${exp.id}`] || 0 }}
                                        >
                                            <h3 className="font-bold text-gray-800">{exp.position}</h3>
                                            <div className="flex justify-between text-sm text-gray-500 mb-1">
                                                <span>{exp.company}</span>
                                                <span>{exp.startDate} - {exp.current ? 'Obecnie' : exp.endDate}</span>
                                            </div>
                                            <p className="text-sm text-gray-600 whitespace-pre-line">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {education.length > 0 && (
                            <section
                                id="header-education"
                                className="space-y-4 resume-section-item"
                                style={{ marginTop: sectionMargins['header-education'] || 0 }}
                            >
                                <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 pb-1" style={{ borderColor: settings.themeColor }}>
                                    Edukacja
                                </h2>
                                <div className="space-y-4">
                                    {education.map(edu => (
                                        <div
                                            key={edu.id}
                                            id={`edu-${edu.id}`}
                                            className="resume-section-item"
                                            style={{ marginTop: sectionMargins[`edu-${edu.id}`] || 0 }}
                                        >
                                            <h3 className="font-bold text-gray-800">{edu.school}</h3>
                                            <div className="flex justify-between text-sm text-gray-500 mb-1">
                                                <span>{edu.degree}</span>
                                                <span>{edu.startDate} - {edu.endDate}</span>
                                            </div>
                                            <p className="text-sm text-gray-600 whitespace-pre-line">{edu.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </>
                )}

                {data.customClause && (
                    <div
                        id="rodo-clause"
                        className="mt-8 pt-4 border-t text-[10px] text-gray-500 text-justify leading-tight resume-section-item"
                        style={sectionMargins['rodo-clause'] ? { marginTop: `${sectionMargins['rodo-clause']}px` } : {}}
                    >
                        {data.customClause}
                    </div>
                )}
            </main>
        </div>
    );
}
