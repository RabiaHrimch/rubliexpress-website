
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "كم من الوقت يستغرق التحويل؟",
    answer: "عادةً ما يتم التحويل في غضون ساعة إلى 4 ساعات عمل بعد استلامنا للمبلغ في المغرب.",
  },
  {
    question: "هل الخدمة آمنة؟ وهل حسابي البنكي في روسيا في خطر؟",
    answer: "نعم، خدمتنا آمنة تمامًا. نحن نستخدم طرقًا متوافقة مع الأنظمة لتجنب أي مشاكل مثل تجميد الحسابات. أموالك في أمان معنا.",
  },
  {
    question: "ما هو الحد الأدنى والأقصى للمبلغ الذي يمكنني تحويله؟",
    answer: "يمكنك تحويل أي مبلغ بين 1,000 و 20,000 درهم مغربي في المرة الواحدة.",
  },
  {
    question: "ماذا لو تأخر التحويل؟",
    answer: "في الحالات النادرة التي قد يحدث فيها تأخير، سيتواصل معك فريق الدعم لدينا على الفور لإطلاعك على المستجدات وتقديم كل التفاصيل",
  },
  {
    question: "هل هناك أي رسوم أخرى غير معلنة؟",
    answer: "لا، على الإطلاق. الرسوم الموضحة هي كل ما ستدفعه. نحن نؤمن بالشفافية الكاملة.",
  },
];


export function Faq() {
  return (
    <section id="faq" className="bg-background py-8 sm:py-16">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">الأسئلة الشائعة</h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            هل لديك أسئلة أخرى؟ لا تتردد في التواصل معنا.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-right text-lg">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
