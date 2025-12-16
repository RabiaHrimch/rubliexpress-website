
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const tiers = [
  { range: "1,000 - 4,999", fee: "9%" },
  { range: "5,000 - 9,999", fee: "8%" },
  { range: "10,000 - 20,000", fee: "7%" },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-background py-8 sm:py-16">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">رسوم تحويل واضحة وشفافة</h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            لا توجد رسوم خفية. أنت تعرف بالضبط ما تدفعه. كلما زاد المبلغ، انخفضت الرسوم.
          </p>
        </div>
        <div className="mt-16 flex items-center justify-center gap-16">
          <div className="hidden md:block">
            <Image 
              src="https://i.postimg.cc/QMzLXFW4/gemini-3-pro-image-preview-2k-nano-banana-pro-a-Please-make-this-loo-removebg-preview-(1).png"
              alt="Illustration of a person holding a large coin"
              width={300}
              height={300}
              className="h-[300px] w-auto"
            />
          </div>
          <Card className="mb-4 flex w-full max-w-md flex-col shadow-lg border-2 border-primary h-auto">
            <CardHeader className="py-4">
              <CardTitle className="text-center">جدول الرسوم</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">المبلغ المحول (بالدرهم المغربي)</TableHead>
                    <TableHead className="text-center">رسوم الخدمة</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tiers.map((tier) => (
                    <TableRow key={tier.range} className="text-sm">
                      <TableCell className="font-medium py-2">{tier.range}</TableCell>
                      <TableCell className="text-center font-bold text-primary text-base py-2">{tier.fee}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
             <CardFooter className="flex flex-col items-start gap-2 justify-between px-4 pt-4 pb-8">
                <p className="font-medium text-sm flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500"/> نستخدم سعر الصرف الحقيقي من Google.</p>
                <p className="font-medium text-sm flex items-center gap-2 mb-4"><CheckCircle2 className="h-4 w-4 text-green-500"/> لا توجد أي رسوم إضافية أو مخفية.</p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
