
"use client";

import { useState, useEffect, useCallback } from "react";
import { z } from "zod";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { TransferDialog } from "./TransferDialog";

const formSchema = z.object({
  amount: z.coerce
    .number()
});

export function Hero({ exchangeRate }: { exchangeRate: number }) {
  const [calculatedValues, setCalculatedValues] = useState({
    fee: 0,
    feePercentage: 0,
    receivedAmount: 0,
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      amount: '' as any,
    },
  });

  const amount = useWatch({
    control: form.control,
    name: "amount",
  });

  const calculateFees = useCallback(
    (val: number | undefined) => {
      const numericVal = Number(val);
      if (val === undefined || val === null || isNaN(numericVal) || numericVal === 0) {
        setCalculatedValues({ fee: 0, feePercentage: 0, receivedAmount: 0 });
        return;
      }

      let feePercentage = 0;
      if (numericVal >= 1000 && numericVal <= 4999) {
        feePercentage = 9;
      } else if (numericVal >= 5000 && numericVal <= 9999) {
        feePercentage = 8;
      } else if (numericVal >= 10000 && numericVal <= 20000) {
        feePercentage = 7;
      }

      const fee = (numericVal * feePercentage) / 100;
      const amountAfterFee = numericVal - fee;
      const receivedAmount = amountAfterFee * exchangeRate;

      setCalculatedValues({
        fee,
        feePercentage,
        receivedAmount,
      });
    },
    [exchangeRate]
  );
  
  useEffect(() => {
    if (amount && !form.formState.errors.amount) {
        calculateFees(amount);
    } else {
        calculateFees(undefined);
    }
  }, [amount, calculateFees, form.formState.errors.amount]);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };


  return (
    <section id="hero" className="relative bg-primary text-primary-foreground">
      <div className="hero relative z-10 flex flex-col items-center gap-12 pt-16 pb-20 md:grid md:grid-cols-2 md:items-start md:py-24">
        <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-right md:mr-4">
          <h1 className="mt-16 font-headline text-4xl font-bold !leading-tight tracking-tighter text-white md:mt-0 md:text-[28px] lg:text-5xl">
            تحويل MAD → RUB <br /> بسهولة وأمان للطلبة المغاربة في روسيا
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-primary-foreground md:mx-0">
            RubliExpress – تحويل سريع، آمن، بسعر Google الحقيقي
          </p>
        </div>

        <div id="calculator" className="w-full flex items-center justify-center">
          <Card className="w-full max-w-md shadow-2xl bg-card text-card-foreground">
            <CardHeader>
              <CardTitle>محول العملات</CardTitle>
              <CardDescription>ابدأ عملية التحويل الخاصة بك هنا.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form id="hero-form" className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>المبلغ الذي تريد تحويله (MAD)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="أدخل المبلغ الذي تريد تحويله" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-2 rounded-lg border bg-muted/50 p-4 text-sm text-foreground">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">سعر الصرف الحالي</span>
                      <span className={cn("font-mono font-semibold text-primary")}>
                        MAD = {exchangeRate.toFixed(2)} RUB
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">رسوم التحويل ({calculatedValues.feePercentage}%)</span>
                      <span>- {calculatedValues.fee.toFixed(2)} MAD</span>
                    </div>
                    <div className="flex items-center justify-between border-t pt-2 font-bold">
                      <span>ستحصل على</span>
                      <span className="font-mono text-lg">{calculatedValues.receivedAmount.toFixed(2)} RUB</span>
                    </div>
                  </div>
                </form>
              </Form>
            </CardContent>
            <CardFooter>
                <TransferDialog 
                    amount={Number(amount) || 1000} 
                    onOpenChange={setIsDialogOpen}
                    open={isDialogOpen}
                >
                    <Button 
                        className="w-full" 
                        disabled={!form.formState.isValid} 
                        variant="secondary"
                    >
                        دعنا نبدأ
                    </Button>
               </TransferDialog>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-10 flex w-full flex-row justify-center gap-4 md:col-start-1 md:row-start-2 md:justify-start md:-mt-24 md:mr-4">
          <TransferDialog
            amount={Number(amount) || 1000}
            open={isDialogOpen}
            onOpenChange={setIsDialogOpen}
          >
            <Button size="lg">
              دعنا نبدأ <ArrowLeft className="ml-2 h-5 w-5" />
            </Button>
          </TransferDialog>
          <Button size="lg" variant="secondary" asChild>
              <a href="#contact" onClick={(e) => handleSmoothScroll(e, 'contact')}>تواصل معنا</a>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pt-32">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 352" preserveAspectRatio="none" className="relative block h-[18rem] md:h-[30rem] w-full">
          <path fill="hsl(var(--card))" fillOpacity="1" d="M0,144L80,138.7C160,133,320,123,480,133.3C640,144,800,176,960,176C1120,176,1280,144,1360,128L1440,112L1440,352L1360,352C1280,352,1120,352,960,352C800,352,640,352,480,352C320,352,160,352,80,352L0,352Z"></path>
        </svg>
      </div>
    </section>
  );
}
