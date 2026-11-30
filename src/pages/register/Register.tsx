import { BrandLogo } from "@/components/BrandLogo";


export function Register() {
    return (
        <>
        <BrandLogo/>
        
        <main className="
         min-h-screen 
         flex flex-col
      "
            >
                <div className="
            bg-accent-foreground
            w-full
            flex flex-col gap-1
            px-10
            ">
                    <h1 className="text-white text-2xl font-bold tracking-wider uppercase">My Details</h1>
                    <p className="text-white text-xs font-normal tracking-wider uppercase">Information saved to prefill invoices.</p>
                </div>
            </main>

        </>

    )
}