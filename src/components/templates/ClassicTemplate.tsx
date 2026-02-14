import { ResumeData } from "@/types/resume";
import { formatters } from "@/lib/validation";

export function ClassicTemplate({ data }: { data: ResumeData }) {
    const { personalInfo, experience, education, skills, languages, settings } = data;

    return (
        <div className={`w-full h-full min-h-[297mm] p-12 bg-white font-serif text-gray-900 ${settings.font}`}>
            <header className="border-b-2 border-gray-800 pb-6 mb-8 text-center">
                {personalInfo.photoUrl && (
                    <div className="w-32 h-32 mx-auto mb-4 overflow-hidden rounded-md border border-gray-300">
                        <img
                            src={personalInfo.photoUrl}
                            alt={personalInfo.fullName}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}
                <h1 className="text-3xl font-bold uppercase mb-2">{personalInfo.fullName}</h1>
                <div className="flex flex-wrap justify-center gap-4 text-sm">
                    {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>}
                    {personalInfo.email && (personalInfo.phone || personalInfo.address || personalInfo.website) && <span>•</span>}

                    {personalInfo.phone && <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="hover:underline">{personalInfo.phone}</a>}
                    {personalInfo.phone && (personalInfo.address || personalInfo.website) && <span>•</span>}

                    {personalInfo.address && <span>{personalInfo.address}</span>}
                    {personalInfo.address && personalInfo.website && <span>•</span>}

                    {personalInfo.website && (
                        <a href={formatters.url(personalInfo.website)} target="_blank" rel="noopener noreferrer" className="hover:underline">
                            {personalInfo.website}
                        </a>
                    )}
                </div>
            </header>

            {/* Sections */}
            <div className="space-y-6">
                <section>
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4">Podsumowanie</h2>
                    <p>{personalInfo.summary}</p>
                </section>

                <section>
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4">Doświadczenie</h2>
                    {experience.map(exp => (
                        <div key={exp.id} className="mb-4">
                            <div className="flex justify-between font-bold">
                                <span>{exp.position}</span>
                                <span>{exp.startDate} - {exp.current ? 'Obecnie' : exp.endDate}</span>
                            </div>
                            <div className="italic mb-1">{exp.company}</div>
                            <p className="text-sm">{exp.description}</p>
                        </div>
                    ))}
                </section>

                <section>
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4">Edukacja</h2>
                    {education.map(edu => (
                        <div key={edu.id} className="mb-4">
                            <div className="flex justify-between font-bold">
                                <span>{edu.school}</span>
                                <span>{edu.startDate} - {edu.endDate}</span>
                            </div>
                            <div>{edu.degree}</div>
                        </div>
                    ))}
                </section>

                <section className="grid grid-cols-2 gap-8">
                    <div>
                        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4">Umiejętności</h2>
                        <ul className="list-disc pl-5">
                            {skills.map(s => <li key={s}>{s}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4">Języki</h2>
                        <ul className="list-disc pl-5">
                            {languages.map(l => <li key={l.id}>{l.language} - {l.level}</li>)}
                        </ul>
                    </div>
                </section>

                {data.customClause && (
                    <div className="mt-8 pt-4 border-t text-[10px] text-gray-500 text-justify leading-tight">
                        {data.customClause}
                    </div>
                )}
            </div>
        </div>
    );
}
