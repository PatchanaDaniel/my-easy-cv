import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { CVForm } from "@/components/CVForm";
import { CVPreview } from "@/components/CVPreview";
import { Download, FileText } from "lucide-react";
import type { CVData } from "@/types/cv";
import { toast } from "sonner";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  const [cvData, setCvData] = useState<CVData>({
    personalInfo: {
      fullName: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      summary: "",
    },
    experiences: [],
    education: [],
    skills: [],
  });

  const previewRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    if (!cvData.personalInfo.fullName || !cvData.personalInfo.title) {
      toast.error("Veuillez remplir au moins votre nom et votre titre");
      return;
    }
    window.print();
    toast.success("CV enregistré en PDF !");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div
        className="relative bg-gradient-primary text-primary-foreground py-16 px-4 print:hidden overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(37, 99, 235, 0.95) 0%, rgba(59, 130, 246, 0.9) 100%), url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto text-center relative z-10">
          <div className="flex justify-center mb-6 animate-fade-in">
            <div className="bg-white/10 p-4 rounded-full backdrop-blur-sm">
              <FileText className="h-16 w-16" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4 animate-fade-in">
            Générateur de CV Professionnel
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto animate-fade-in">
            Créez un CV élégant et professionnel en quelques minutes
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Form */}
          <div className="print:hidden">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Vos Informations</h2>
              <p className="text-muted-foreground">
                Remplissez le formulaire et visualisez votre CV en temps réel
              </p>
            </div>
            <CVForm data={cvData} onChange={setCvData} />
          </div>

          {/* Preview */}
          <div>
            <div className="mb-6 flex justify-between items-center print:hidden">
              <div>
                <h2 className="text-2xl font-bold mb-2">Aperçu</h2>
                <p className="text-muted-foreground">
                  Votre CV mis en forme automatiquement
                </p>
              </div>
              <Button onClick={handlePrint} variant="premium" size="lg">
                <Download className="mr-2 h-5 w-5" />
                Télécharger PDF
              </Button>
            </div>
            <div ref={previewRef} className="print:p-0">
              <CVPreview data={cvData} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          @page {
            margin: 0.5cm;
            size: A4;
          }
          
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          
          body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          
          /* Hide everything except the preview */
          body > div:first-child > div:first-child > div:first-child {
            display: none !important;
          }
          
          body > div:first-child > div:nth-child(2) {
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          
          body > div:first-child > div:nth-child(2) > div {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          
          /* Hide form column */
          body > div:first-child > div:nth-child(2) > div > div:first-child {
            display: none !important;
          }
          
          /* Show only preview */
          body > div:first-child > div:nth-child(2) > div > div:last-child {
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          
          .print\\:hidden {
            display: none !important;
          }
          
          .print\\:p-0 {
            padding: 0 !important;
            margin: 0 !important;
          }
          
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          
          .print\\:border-none {
            border: none !important;
          }
          
          /* Optimize CV card for print */
          [class*="Card"] {
            box-shadow: none !important;
            border: none !important;
            padding: 1cm !important;
            margin: 0 !important;
            page-break-inside: avoid;
          }
          
          /* Prevent page breaks in important sections */
          h1, h2, h3 {
            page-break-after: avoid;
          }
          
          /* Better spacing for print */
          .container {
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Index;
