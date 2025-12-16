
"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل."),
  email: z.string().email("البريد الإلكتروني غير صالح."),
  message: z.string().min(10, "الرسالة يجب أن تكون 10 أحرف على الأقل."),
});


const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg 
        width="24px" 
        height="24px" 
        viewBox="0 0 24 24" 
        role="img" 
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        className={className}
    >
        <title>WhatsApp icon</title>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
);


const TelegramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <title>Telegram</title>
    <path d="M15 10l-4 4 6 6 4-16-18 7 4 2 2 6 3-4"></path>
  </svg>
);


export function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const defaultMessage = "السلام عليكم، أرغب في تحويل مبلغ من الدرهم المغربي إلى الروبل الروسي.\nمن فضلك أحتاج معرفة الخطوات والرسوم.";
  const encodedMessage = encodeURIComponent(defaultMessage);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbxWreraBr7FA4OXzwmGKcv9RlCmiu8dVAsHdw6F6TM95wN1KM5t8DqmhNjFAkqCAQsidg/exec', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
        mode: 'no-cors',
      });

      toast({
        title: "تم إرسال الرسالة بنجاح!",
        description: "شكرًا لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.",
      });
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "حدث خطأ ما!",
        description: "way",
      });
    }
  }

  return (
    <section id="contact" className="bg-background py-8 sm:py-16">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">تواصل معنا</h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            هل لديك سؤال؟ فريق الدعم لدينا جاهز للمساعدة. املأ النموذج أدناه وسنعاود الاتصال بك.
          </p>
        </div>
        <div className="mx-auto mt-16 flex max-w-5xl flex-col justify-center gap-8 md:flex-row">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>أرسل لنا رسالة</CardTitle>
              <CardDescription>نتطلع إلى الاستماع منك!</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>الاسم الكامل</FormLabel>
                        <FormControl>
                          <Input placeholder="اسمك الكامل" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>البريد الإلكتروني</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="example@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>رسالتك</FormLabel>
                        <FormControl>
                          <Textarea placeholder="اكتب رسالتك هنا..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
          <Card className="w-full border-0 shadow-none">
            <CardHeader>
              <CardTitle>معلومات الاتصال</CardTitle>
              <CardDescription>يمكنك أيضًا التواصل معنا مباشرة عبر هذه القنوات.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
               <a href={`https://wa.me/+79960418590?text=${encodedMessage}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex items-center gap-4 text-lg p-2 rounded-lg group transition-colors">
                 <div className="p-2 rounded-full group-hover:bg-accent transition-colors">
                    <WhatsAppIcon className="h-6 w-6 text-primary group-hover:text-accent-foreground" />
                 </div>
                <span>WhatsApp</span>
              </a>
               <a href={`https://t.me/RubliExpress?text=${encodedMessage}`} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="flex items-center gap-4 text-lg p-2 rounded-lg group transition-colors">
                <div className="p-2 rounded-full group-hover:bg-accent transition-colors">
                    <TelegramIcon className="h-6 w-6 text-primary group-hover:text-accent-foreground" />
                </div>
                <span>Telegram</span>
              </a>
              <a href={`mailto:contact@rubliexpress.com?subject=Inquiry&body=${encodedMessage}`} target="_blank" rel="noopener noreferrer" aria-label="Email" className="flex items-center gap-4 text-lg p-2 rounded-lg group transition-colors">
                <div className="p-2 rounded-full group-hover:bg-accent transition-colors">
                    <Mail className="h-6 w-6 text-primary group-hover:text-accent-foreground" />
                </div>
                <span>contact@rubliexpress.com</span>
              </a>
               <div className="pt-4 space-y-2">
                <h3 className="text-xl font-semibold leading-none tracking-tight px-1">موقعنا</h3>
                 <div className="flex items-center gap-4 text-lg p-4 rounded-lg bg-card">
                    <MapPin className="ml-2 h-6 w-6 text-primary" />
                    <span>Russia, Nizhny Novgorod</span>
                 </div>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
