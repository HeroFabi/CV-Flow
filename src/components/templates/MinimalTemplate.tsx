import { ResumeData } from "@/types/resume";
import { formatters } from "@/lib/validation";

export function MinimalTemplate({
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
            className={`w-full flex flex-col bg-white text-gray-900 ${settings.font}`}
            style={{ minHeight, padding: '3rem' }}
        >
            <header className="border-b pb-6 mb-8 shrink-0">
                <h1 className="text-4xl font-light uppercase tracking-widest mb-4">{personalInfo.fullName}</h1>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                    {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="hover:text-black transition-colors">{personalInfo.email}</a>}
                    {personalInfo.phone && <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="hover:text-black transition-colors">{personalInfo.phone}</a>}
                    {personalInfo.address && <span>{personalInfo.address}</span>}
                    {personalInfo.website && (
                        <a href={formatters.url(personalInfo.website)} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                            {personalInfo.website}
                        </a>
                    )}
                </div>
            </header>

            <div className="space-y-8 flex-1">
                {personalInfo.summary && (
                    <section>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Podsumowanie</h2>
                        <p className="leading-relaxed text-gray-700">{personalInfo.summary}</p>
                    </section>
                )}

                {settings.educationFirst ? (
                    <>
                        {education.length > 0 && (
                            <section
                                id="header-education"
                                className="resume-section-item"
                                style={{ marginTop: sectionMargins['header-education'] || 0 }}
                            >
                                <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Edukacja</h2>
                                <div className="space-y-6">
                                    {education.map(edu => (
                                        <div
                                            key={edu.id}
                                            id={`edu-${edu.id}`}
                                            className="resume-section-item"
                                            style={{ marginTop: sectionMargins[`edu-${edu.id}`] || 0 }}
                                        >
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="font-medium text-lg">{edu.school}</h3>
                                                <span className="text-sm text-gray-500">{edu.startDate} - {edu.endDate}</span>
                                            </div>
                                            <div className="text-gray-600 mb-2">{edu.degree}</div>
                                            {edu.description && <p className="text-sm text-gray-500">{edu.description}</p>}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                        {experience.length > 0 && (
                            <section
                                id="header-experience"
                                className="resume-section-item"
                                style={{ marginTop: sectionMargins['header-experience'] || 0 }}
                            >
                                <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Doświadczenie</h2>
                                <div className="space-y-6">
                                    {experience.map(exp => (
                                        <div
                                            key={exp.id}
                                            id={`exp-${exp.id}`}
                                            className="resume-section-item"
                                            style={{ marginTop: sectionMargins[`exp-${exp.id}`] || 0 }}
                                        >
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="font-medium text-lg">{exp.position}</h3>
                                                <span className="text-sm text-gray-500">{exp.startDate} - {exp.current ? 'Obecnie' : exp.endDate}</span>
                                            </div>
                                            <div className="text-gray-600 mb-2">{exp.company}</div>
                                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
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
                                className="resume-section-item"
                                style={{ marginTop: sectionMargins['header-experience'] || 0 }}
                            >
                                <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Doświadczenie</h2>
                                <div className="space-y-6">
                                    {experience.map(exp => (
                                        <div
                                            key={exp.id}
                                            id={`exp-${exp.id}`}
                                            className="resume-section-item"
                                            style={{ marginTop: sectionMargins[`exp-${exp.id}`] || 0 }}
                                        >
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="font-medium text-lg">{exp.position}</h3>
                                                <span className="text-sm text-gray-500">{exp.startDate} - {exp.current ? 'Obecnie' : exp.endDate}</span>
                                            </div>
                                            <div className="text-gray-600 mb-2">{exp.company}</div>
                                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {education.length > 0 && (
                            <section
                                id="header-education"
                                className="resume-section-item"
                                style={{ marginTop: sectionMargins['header-education'] || 0 }}
                            >
                                <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Edukacja</h2>
                                <div className="space-y-6">
                                    {education.map(edu => (
                                        <div
                                            key={edu.id}
                                            id={`edu-${edu.id}`}
                                            className="resume-section-item"
                                            style={{ marginTop: sectionMargins[`edu-${edu.id}`] || 0 }}
                                        >
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="font-medium text-lg">{edu.school}</h3>
                                                <span className="text-sm text-gray-500">{edu.startDate} - {edu.endDate}</span>
                                            </div>
                                            <div className="text-gray-600 mb-2">{edu.degree}</div>
                                            {edu.description && <p className="text-sm text-gray-500">{edu.description}</p>}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </>
                )}

                <div className="grid grid-cols-2 gap-8 pt-4 border-t">
                    {skills.length > 0 && (
                        <div
                            id="header-skills"
                            className="resume-section-item"
                            style={{ marginTop: sectionMargins['header-skills'] || 0 }}
                        >
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Umiejętności</h2>
                            <ul className="space-y-1 text-gray-700">
                                {skills.map((s, i) => (
                                    <li
                                        key={s}
                                        id={`skill-${i}`}
                                        className="resume-section-item"
                                        style={{ marginTop: sectionMargins[`skill-${i}`] || 0 }}
                                    >
                                        {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {languages.length > 0 && (
                        <div
                            id="header-languages"
                            className="resume-section-item"
                            style={{ marginTop: sectionMargins['header-languages'] || 0 }}
                        >
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Języki</h2>
                            <ul className="space-y-1 text-gray-700">
                                {languages.map((l, i) => (
                                    <li
                                        key={l.id}
                                        id={`lang-${i}`}
                                        className="resume-section-item"
                                        style={{ marginTop: sectionMargins[`lang-${i}`] || 0 }}
                                    >
                                        {l.language} <span className="text-gray-400 text-xs ml-1">{l.level}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {data.customClause && (
                    <div
                        id="rodo-clause"
                        className="mt-12 pt-4 border-t text-[10px] text-gray-400 text-justify leading-tight resume-section-item"
                        style={sectionMargins['rodo-clause'] ? { marginTop: `${sectionMargins['rodo-clause']}px` } : {}}
                    >
                        {data.customClause}
                    </div>
                )}
            </div>
        </div>
    );
}
