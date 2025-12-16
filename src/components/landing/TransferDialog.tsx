
"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Mail, Zap } from "lucide-react";
import React from "react";
import { useToast } from "@/hooks/use-toast";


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


const formSchema = z.object({
  fullName: z.string().min(2, { message: "الاسم يجب أن يكون حرفين على الأقل." }),
  contactInfo: z.string().min(5, { message: "يرجى إدخال معلومات اتصال صالحة." }),
  amount: z.coerce.number(),
  receiveMethod: z.enum(["cash", "bank_transfer"], {
    required_error: "الرجاء اختيار طريقة الاستلام.",
  }),
});

interface TransferDialogProps {
  amount: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function TransferDialog({ amount, open, onOpenChange, children }: TransferDialogProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      contactInfo: "",
      amount: '' as any,
    },
  });

  const defaultMessage = "السلام عليكم، أرغب في تحويل مبلغ من الدرهم المغربي إلى الروبل الروسي.\nمن فضلك أحتاج معرفة الخطوات والرسوم.";
  const encodedMessage = encodeURIComponent(defaultMessage);

  React.useEffect(() => {
    if (open) {
      if (amount > 0) {
        form.setValue('amount', amount);
      } else {
        form.setValue('amount', '' as any);
      }
    }
  }, [amount, open, form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    fetch('https://script.google.com/macros/s/AKfycbwSTkVllF-npE4OM3zLUR71LGiHTMxH9UnEDXrquvIAqi8fQRRAAp5HbRmsH4wcWSisCg/exec', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
      mode: 'no-cors',
    }).catch(error => {
      // This catch will likely not be triggered for CORS errors,
      // but it's good practice to have it for other network issues.
      toast({
        variant: "destructive",
        title: "حدث خطأ ما!",
        description: "لم نتمكن من إرسال طلبك. يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة.",
      });
    });

    // Since 'no-cors' mode prevents reading the response, we assume success and show the success message.
    // The actual error handling would be in your Google Sheet if the data doesn't appear.
    toast({
      title: "تم إرسال طلبك بنجاح!",
      description: "شكرًا لك. سنتواصل معك قريبًا لتأكيد التفاصيل.",
    });
    form.reset({ fullName: "", contactInfo: "", amount: '' as any, receiveMethod: undefined });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent 
        dir="rtl"
        className="sm:max-w-[480px] h-screen flex flex-col py-4 px-6 text-right"
      >
        <DialogHeader className="text-center flex-shrink-0">
          <DialogTitle className="text-xl">طلب تحويل جديد</DialogTitle>
          <DialogDescription className="text-sm">
            أكمل النموذج أدناه لبدء عملية التحويل. سنتواصل معك قريبًا لتأكيد التفاصيل.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-grow flex flex-col justify-center">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
                <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-sm">الاسم الكامل</FormLabel>
                    <FormControl>
                        <Input placeholder="اسمك الكامل" {...field} autoComplete="off" />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="contactInfo"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-sm">واتساب / تيليجرام / بريد إلكتروني</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., +7999... or example@gmail.com" {...field} autoComplete="off" />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-sm">المبلغ المراد تحويله (MAD)</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="أدخل المبلغ الذي تريد تحويله" {...field} autoComplete="off" />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                  control={form.control}
                  name="receiveMethod"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm">كيف تريد استلام الروبل؟</FormLabel>
                      <FormControl>
                        <div
                            role="radiogroup"
                            aria-labelledby="receive-method-label"
                            onBlur={field.onBlur}
                            className="grid grid-cols-2 gap-2"
                        >
                            <label className="relative">
                                <input
                                    type="radio"
                                    name={field.name}
                                    className="custom-radio"
                                    value="cash"
                                    checked={field.value === "cash"}
                                    onChange={() => field.onChange("cash")}
                                />
                                <div className="custom-radio-box">
                                 <span className="custom-radio-box-label">
                                    كاش يدًا بيد
                                 </span>
                                </div>
                            </label>
                            <label className="relative">
                                <input
                                    type="radio"
                                    name={field.name}
                                    className="custom-radio"
                                    value="bank_transfer"
                                    checked={field.value === "bank_transfer"}
                                    onChange={() => field.onChange("bank_transfer")}
                                />
                                <div className="custom-radio-box">
                                 <span className="custom-radio-box-label">
                                    تحويل إلى بنك روسي
                                 </span>
                                </div>
                            </label>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                 <DialogFooter className="!mt-3 pt-2">
                    <Button type="submit" className="w-full" variant="default" disabled={!form.formState.isValid || form.formState.isSubmitting}>
                        {form.formState.isSubmitting ? 'جاري الإرسال...' : <>إرسال الطلب <Zap className="mr-2 h-4 w-4" /></>}
                    </Button>
                </DialogFooter>
            </form>
            </Form>
        </div>

        <div className="flex-shrink-0">
            <Separator className="my-2" />
            
            <div className="text-center">
                <p className="text-xs font-medium text-muted-foreground mb-2">أو تواصل معنا مباشرة لبدء التحويل فوراً</p>
                <div className="flex justify-center gap-2">
                   <Button asChild variant="outline" size="sm">
                        <a href={`https://wa.me/+79960418590?text=${encodedMessage}`} target="_blank" rel="noopener noreferrer">
                           <WhatsAppIcon className="h-5 w-5 ml-2 text-green-500" /> WhatsApp
                        </a>
                   </Button>
                    <Button asChild variant="outline" size="sm">
                        <a href={`https://t.me/RubliExpress?text=${encodedMessage}`} target="_blank" rel="noopener noreferrer">
                            <TelegramIcon className="h-5 w-5 ml-2 text-blue-500" /> Telegram
                        </a>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                        <a href={`mailto:contact@rubliexpress.com?subject=Inquiry&body=${encodedMessage}`}>
                            <Mail className="h-5 w-5 ml-2" /> Email
                        </a>
                    </Button>
                </div>
            </div>
        </div>

      </DialogContent>
    </Dialog>
  );
}
