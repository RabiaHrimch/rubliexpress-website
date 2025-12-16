
import { ShieldCheck, MessageSquare, Zap, Globe } from "lucide-react";

const benefits = [
  { icon: <ShieldCheck className="h-8 w-8 text-primary" />, title: "عملية آمنة 100%", description: "نستخدم قنوات تحويل موثوقة لتجنب أي مشاكل مع البنوك." },
  { icon: <Globe className="h-8 w-8 text-primary" />, title: "سعر صرف Google", description: "تحصل على سعر الصرف الحقيقي كما يظهر في Google، بدون هوامش خفية." },
  { icon: <Zap className="h-8 w-8 text-primary" />, title: "سرعة في الاستلام", description: "تصل أموالك إلى حسابك الروسي في أسرع وقت ممكن." },
  { icon: <MessageSquare className="h-8 w-8 text-primary" />, title: "تواصل واضح ومباشر", description: "فريقنا متواجد للإجابة على جميع أسئلتك وإرشادك خطوة بخطوة." },
];

export function WhyTrustUs() {
  return (
    <section id="why-trust-us" className="bg-background py-8 sm:py-16">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">لماذا يثق بنا الطلبة؟</h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            نحن أكثر من مجرد خدمة تحويل أموال، نحن شريكك الموثوق في روسيا.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div 
              key={benefit.title} 
              className="flex flex-col items-center p-6 text-center rounded-lg bg-card shadow-sm border transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-2"
            >
              {benefit.icon}
              <h3 className="mt-4 text-xl font-bold text-accent">{benefit.title}</h3>
              <p className="mt-2 text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
