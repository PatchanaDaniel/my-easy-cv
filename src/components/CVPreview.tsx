import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";
import type { CVData } from "@/types/cv";

interface CVPreviewProps {
  data: CVData;
}

const skillLevelMap = {
  beginner: 25,
  intermediate: 50,
  advanced: 75,
  expert: 100,
};

export const CVPreview = ({ data }: CVPreviewProps) => {
  const formatDate = (date: string, current: boolean) => {
    if (current) return "Présent";
    if (!date) return "";
    const [year, month] = date.split("-");
    const months = [
      "Jan",
      "Fév",
      "Mar",
      "Avr",
      "Mai",
      "Juin",
      "Juil",
      "Août",
      "Sep",
      "Oct",
      "Nov",
      "Déc",
    ];
    return `${months[parseInt(month) - 1]} ${year}`;
  };

  return (
    <Card className="p-8 shadow-premium animate-fade-in bg-card print:shadow-none print:border-none">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-primary mb-2">
          {data.personalInfo.fullName || "Votre Nom"}
        </h1>
        <p className="text-xl text-muted-foreground mb-4">
          {data.personalInfo.title || "Votre Titre"}
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {data.personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {data.personalInfo.email}
            </div>
          )}
          {data.personalInfo.phone && (
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {data.personalInfo.phone}
            </div>
          )}
          {data.personalInfo.location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {data.personalInfo.location}
            </div>
          )}
        </div>
      </div>

      <Separator className="my-6" />

      {/* Summary */}
      {data.personalInfo.summary && (
        <>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-primary mb-3">
              Résumé Professionnel
            </h2>
            <p className="text-foreground leading-relaxed">
              {data.personalInfo.summary}
            </p>
          </div>
          <Separator className="my-6" />
        </>
      )}

      {/* Experience */}
      {data.experiences.length > 0 && (
        <>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-primary mb-4">
              Expérience Professionnelle
            </h2>
            <div className="space-y-4">
              {data.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="relative pl-6 border-l-2 border-primary/30"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                  <h3 className="font-bold text-lg">{exp.title}</h3>
                  <div className="text-muted-foreground mb-2">
                    <span className="font-semibold">{exp.company}</span>
                    {exp.location && <span> • {exp.location}</span>}
                  </div>
                  {(exp.startDate || exp.endDate) && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="h-3 w-3" />
                      <span>
                        {formatDate(exp.startDate, false)} -{" "}
                        {formatDate(exp.endDate, exp.current)}
                      </span>
                    </div>
                  )}
                  {exp.description && (
                    <p className="text-foreground mt-2 whitespace-pre-line">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
          <Separator className="my-6" />
        </>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-primary mb-4">Formation</h2>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div
                  key={edu.id}
                  className="relative pl-6 border-l-2 border-accent/30"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent"></div>
                  <h3 className="font-bold text-lg">{edu.degree}</h3>
                  <div className="text-muted-foreground mb-2">
                    <span className="font-semibold">{edu.institution}</span>
                    {edu.location && <span> • {edu.location}</span>}
                  </div>
                  {(edu.startDate || edu.endDate) && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>
                        {formatDate(edu.startDate, false)} -{" "}
                        {formatDate(edu.endDate, edu.current)}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <Separator className="my-6" />
        </>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-primary mb-4">Compétences</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span
                key={skill.id}
                className="px-4 py-2 bg-gradient-primary text-primary-foreground rounded-full font-medium text-sm"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};
