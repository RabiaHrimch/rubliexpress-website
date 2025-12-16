
import { Banknote, Landmark, ShieldOff, Hourglass } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const problems = [
  {
    icon: <Landmark className="h-8 w-8 text-accent" />,
    title: "تجميد الحسابات البنكية",
    description: "البنوك الروسية قد تقوم بتجميد الحسابات فجأة ودون سابق إنذار، مما يتركك بدون أموال.",
  },
  {
    icon: <Banknote className="h-8 w-8 text-accent" />,
    title: "أسعار صرف سيئة",
    description: "الوسطاء غير الرسميين يقدمون أسعار صرف ضعيفة جدًا، مما يجعلك تخسر جزءًا كبيرًا من أموالك.",
  },
  {
    icon: <ShieldOff className="h-8 w-8 text-accent" />,
    title: "مخاطر العملات الرقمية",
    description: "التحويل عبر العملات الرقمية معقد، محفوف بالمخاطر، ويواجه قيودًا متزايدة في روسيا.",
  },
  {
    icon: <Hourglass className="h-8 w-8 text-accent" />,
    title: "إجراءات معقدة وضياع الوقت",
    description: "الطرق التقليدية تتطلب الكثير من الإجراءات، مما يسبب لك التوتر ويضيع وقتك الثمين.",
  },
];

export function Problems() {
  return (
    <section id="problems" className="bg-background py-8 sm:py-16">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            لماذا تحويل الأموال إلى روسيا صعب جدًا؟
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            الطلبة لا يعرفون الطريقة الآمنة للتحويل ويواجهون العديد من العقبات التي تزيد من توترهم.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => (
            <div key={problem.title} className="flex flex-col items-center text-center p-6 rounded-lg border bg-card shadow-lg hover:shadow-xl transition-shadow">
                {problem.icon}
                <h3 className="mt-4 text-xl font-bold text-primary">{problem.title}</h3>
                <p className="mt-2 text-muted-foreground">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
