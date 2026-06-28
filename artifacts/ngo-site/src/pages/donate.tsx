import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const donateSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  amount: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Please enter a valid amount greater than 0",
  }),
});

type DonateValues = z.infer<typeof donateSchema>;

export function Donate() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<DonateValues>({
    resolver: zodResolver(donateSchema),
    defaultValues: {
      name: "",
      email: "",
      amount: "",
    },
  });

  const presetAmounts = ["25", "50", "100", "250"];

  function onSubmit(data: DonateValues) {
    // Frontend-only confirmation state
    setIsSubmitted(true);
    console.log("Donation simulated:", data);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          
          <div className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm">
            {isSubmitted ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-10 w-10 fill-current" />
                </div>
                <h2 className="text-3xl font-serif text-foreground mb-4">Thank you for your generosity!</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Your contribution helps us continue building stronger communities. We've sent a receipt to your email.
                </p>
                <Button 
                  variant="outline" 
                  className="rounded-full"
                  onClick={() => {
                    setIsSubmitted(false);
                    form.reset();
                  }}
                >
                  Make another donation
                </Button>
              </div>
            ) : (
              <>
                <div className="text-center mb-10">
                  <h1 className="text-3xl md:text-4xl font-serif text-foreground mb-4">Make a Donation</h1>
                  <p className="text-muted-foreground">
                    Your support provides direct resources to those in need. Every contribution matters.
                  </p>
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    
                    <div className="space-y-4">
                      <FormLabel className="text-base text-foreground">Select Amount (USD)</FormLabel>
                      <div className="grid grid-cols-4 gap-3">
                        {presetAmounts.map((amount) => (
                          <Button
                            key={amount}
                            type="button"
                            variant={form.watch("amount") === amount ? "default" : "outline"}
                            className="rounded-xl h-12 text-lg"
                            onClick={() => form.setValue("amount", amount, { shouldValidate: true })}
                          >
                            ${amount}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <FormField
                      control={form.control}
                      name="amount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Custom Amount</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                              <Input placeholder="Other amount" className="pl-8 h-12 rounded-xl" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Jane Doe" className="h-12 rounded-xl" {...field} />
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
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="jane@example.com" type="email" className="h-12 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="pt-6">
                      <Button type="submit" size="lg" className="w-full rounded-full text-lg h-14">
                        Proceed with Donation
                      </Button>
                      <p className="text-center text-xs text-muted-foreground mt-4">
                        This is a secure, encrypted transaction.
                      </p>
                    </div>
                  </form>
                </Form>
              </>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
