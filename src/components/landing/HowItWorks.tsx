
"use client";

import { CircleUser, HandCoins, Send, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { TransferDialog } from "./TransferDialog";

const steps = [
    { icon: <HandCoins className="h-10 w-10 text-primary" />, title: "أدخل المبلغ", description: "استخدم الآلة الحاسبة لمعرفة المبلغ الذي سيحصل عليه والرسوم المطبقة." },
    { icon: <CircleUser className="h-10 w-10 text-primary" />, title: "تأكيد المعلومات", description: "املأ بياناتك وتفاصيل حسابك البنكي الروسي الذي تود استلام الأموال عليه." },
    { icon: <Send className="h-10 w-10 text-primary" />, title: "التحويل المحلي", description: "سنزودك بتفاصيل حساب بنكي مغربي لإجراء تحويل محلي بالمبلغ المتفق عليه." },
    { icon: <Smile className="h-10 w-10 text-primary" />, title: "استلم أموالك", description: "بمجرد تأكيد استلامنا للمبلغ، سيتم تحويل الروبل إلى حسابك في روسيا بسرعة وأمان." }
];

export function HowItWorks() {
    const defaultMessage = "السلام عليكم، أرغب في تحويل مبلغ من الدرهم المغربي إلى الروبل الروسي.\nمن فضلك أحتاج معرفة الخطوات والرسوم.";
    const encodedMessage = encodeURIComponent(defaultMessage);

    return (
        <section id="how-it-works" className="bg-background py-8 sm:py-16 relative -mt-px">
            <div className="container">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary">طريقة عملنا بسيطة في 4 خطوات</h2>
                    <p className="mt-6 text-lg leading-8 text-muted-foreground">لقد صممنا عملية سهلة وسريعة لتوفير وقتك وجهدك.</p>
                </div>
                <div className="relative mt-16">
                    
                    <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
                        {steps.map((step, index) => (
                            <div key={step.title} className="relative flex flex-col items-center text-center">
                                <div className="absolute -top-5 flex h-10 w-10 items-center justify-center rounded-full bg-background border-2 border-primary text-primary md:static md:mb-4 md:h-20 md:w-20 md:border-2 md:bg-primary/10">
                                    <span className="font-bold text-lg md:hidden">{index + 1}</span>
                                    <div className="hidden md:flex">{step.icon}</div>
                                </div>
                                <div className="mt-8 md:mt-0">
                                  <h3 className="text-xl font-bold text-primary">{step.title}</h3>
                                  <p className="mt-2 text-muted-foreground">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                 <div className="mt-12 text-center md:hidden">
                    <Button asChild size="lg" variant="secondary">
                        <a href={`https://t.me/RubliExpress?text=${encodedMessage}`} target="_blank" rel="noopener noreferrer">لنبدأ الآن</a>
                    </Button>
                </div>
            </div>
        </section>
    );
}
