import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@phosphor-icons/react";


const registerFormSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.email("Please enter a valid email address"),
    phone: z.string(),
    userAddress: z.string(),
    userABN: z.string(),
    bank: z.string(),
    accountName: z.string(),
    bsb: z.string(),
    accNumber: z.string(),
    company: z.string(),
    companyAddress: z.string(),
    suburb: z.string(),
    companyABN: z.string(),
    hourRate: z.number().positive().min(1, "Hourly rate must be greater than zero"),
});

type RegisterFormSchema = z.infer<typeof registerFormSchema>;

export function Register() {
    const { register, handleSubmit, setError, formState: { isSubmitting, errors } } = useForm<RegisterFormSchema>({
        resolver: zodResolver(registerFormSchema),
    });


    function handleRegisterDetails() {
        console.log("sent")
    }
    return (
        <main className="min-h-screen flex flex-col">
            <div className="w-full flex flex-col gap-1 px-5 pt-8">
                <h1 className="text-accent-foreground text-2xl font-bold tracking-wider uppercase">My Details</h1>
                <p className="text-accent-foreground text-xs font-normal tracking-wider">Keep your invoice and bank information in one place. Future invoices use these defaults.</p>
            </div>

            <form onSubmit={handleSubmit(handleRegisterDetails)} className="w-full py-6">
                <div className="w-full grid grid-cols-1 gap-6 lg:grid-cols-2 px-5 py-1">

                    <div className="flex flex-col gap-6">
                        <fieldset className="lg:col-start-1 lg:row-start-1">
                            <legend className="w-full p-3 bg-accent text-accent-foreground font-bold text-sm">01 / PERSONAL DETAILS</legend>
                            <div className="w-full flex flex-col gap-3 border-solid border-gray-300 border-1 p-5 ">
                                <div>
                                    <label htmlFor="fname" className="w-full text-accent-foreground font-bold text-xs">FIRST NAME</label>
                                    <Input id="fname" type="text" {...register("firstName")} autoComplete="fname" placeholder="first name" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div>
                                    <label htmlFor="sname" className="text-accent-foreground font-bold text-xs">LAST NAME</label>
                                    <Input id="sname" type="text" {...register("lastName")} autoComplete="sname" placeholder="last name" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="text-accent-foreground font-bold text-xs">CONTACT NUMBER</label>
                                    <Input id="phone" type="tel" {...register("phone")} autoComplete="phone" placeholder="phone" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div>
                                    <label htmlFor="email" className="text-accent-foreground font-bold text-xs">EMAIL</label>
                                    <Input id="email" type="email" {...register("email")} autoComplete="email" placeholder="email" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div>
                                    <label htmlFor="address" className="text-accent-foreground font-bold text-xs">ADDRESS</label>
                                    <Input id="address" type="text" {...register("userAddress")} autoComplete="address" placeholder="user address" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div> <label htmlFor="abn" className="text-accent-foreground font-bold text-xs">ABN</label>
                                    <Input id="abn" type="text" {...register("userABN")} autoComplete="abn" placeholder="ABN" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>
                            </div>
                        </fieldset>


                        <fieldset className="lg:col-start-2 lg:row-start-1">
                            <legend className="w-full p-3 bg-aged-mustard text-accent-foreground font-bold text-sm">02 / PAYMENT DETAILS</legend>
                            <div className="w-full flex flex-col gap-3 border-solid border-gray-300 border-1 p-5 ">
                                <div>
                                    <label htmlFor="bank" className="w-full text-accent-foreground font-bold text-xs">BANK NAME</label>
                                    <Input id="bank" type="text" {...register("bank")} autoComplete="bank" placeholder="bank" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div>
                                    <label htmlFor="accountName" className="text-accent-foreground font-bold text-xs">ACCOUNT NAME</label>
                                    <Input id="accountName" type="text" {...register("accountName")} autoComplete="accountName" placeholder="account name" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div>
                                    <label htmlFor="bsb" className="text-accent-foreground font-bold text-xs">BSB</label>
                                    <Input id="bsb" type="text" {...register("bsb")} autoComplete="bsb" placeholder="bsb" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div>
                                    <label htmlFor="accnumb" className="text-accent-foreground font-bold text-xs">ACCOUNT NUMBER</label>
                                    <Input id="accnumb" type="text" {...register("accNumber")} autoComplete="account number" placeholder="account number" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>
                            </div>
                        </fieldset>

                    </div>


                    <div className="flex flex-col gap-6">
                        <fieldset className="lg:col-start-2 lg:row-start-2">
                            <legend className="w-full p-3 bg-accent text-accent-foreground font-bold text-sm">03 / DEFAULT BILL TO</legend>
                            <div className="w-full flex flex-col gap-3 border-solid border-gray-300 border-1 p-5 ">
                                <div>
                                    <label htmlFor="company" className="w-full text-accent-foreground font-bold text-xs">CLIENT / COMPANY</label>
                                    <Input id="company" type="text" {...register("company")} autoComplete="company" placeholder="company" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div>
                                    <label htmlFor="street" className="text-accent-foreground font-bold text-xs">STREET ADDRESS</label>
                                    <Input id="street" type="text" {...register("companyAddress")} autoComplete="street address" placeholder="street address" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div>
                                    <label htmlFor="suburb" className="text-accent-foreground font-bold text-xs">SUBURB</label>
                                    <Input id="suburb" type="text" {...register("suburb")} autoComplete="suburb" placeholder="suburb" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>

                                <div>
                                    <label htmlFor="companyabn" className="text-accent-foreground font-bold text-xs">COMPANY ABN</label>
                                    <Input id="companyabn" type="text" {...register("companyABN")} autoComplete="company abn" placeholder="company abn" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>
                            </div>
                        </fieldset>

                        <fieldset className="lg:col-start-1 lg:row-start-2">
                            <legend className="w-full p-3 bg-aged-mustard text-accent-foreground font-bold text-sm">04 / INVOICE PREFERENCES</legend>
                            <div className="w-full flex flex-col gap-3 border-solid border-gray-300 border-1 p-5 ">
                                <div>
                                    <label htmlFor="rate" className="w-full text-accent-foreground font-bold text-xs">DEFAULT HOURLY RATE / AUD</label>
                                    <Input id="rate" type="number" {...register("hourRate", { valueAsNumber: true })} autoComplete="hourly rate" placeholder="50.00" className="w-full py-5 border-gray-300 bg-background rounded-none placeholder:text-xs" />
                                </div>
                            </div>
                        </fieldset>

                    </div>

                </div>
                
                <Button className="w-full bg-destructive flex items-center justify-start gap-1 px-8 py-7">
                        SAVE DETAILS
                        <ArrowRightIcon />
                    </Button>

            </form>
        </main>
    )
}