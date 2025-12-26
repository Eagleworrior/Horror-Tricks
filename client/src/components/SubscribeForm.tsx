import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertSubscriberSchema, type InsertSubscriber } from "@shared/schema";
import { useCreateSubscriber } from "@/hooks/use-subscribers";
import { Loader2, Skull } from "lucide-react";
import { motion } from "framer-motion";

export function SubscribeForm() {
  const { mutate, isPending } = useCreateSubscriber();
  
  const form = useForm<InsertSubscriber>({
    resolver: zodResolver(insertSubscriberSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: InsertSubscriber) => {
    mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="relative">
          <input
            {...form.register("email")}
            placeholder="Enter your email..."
            className="w-full bg-black/50 border border-white/20 text-white placeholder:text-white/30 px-6 py-4 rounded-none focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/70 transition-all font-mono text-sm uppercase tracking-wider backdrop-blur-sm"
            disabled={isPending}
          />
          {form.formState.errors.email && (
            <p className="absolute -bottom-6 left-0 text-xs text-primary font-mono">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: "rgba(220, 38, 38, 0.9)" }}
          whileTap={{ scale: 0.98 }}
          disabled={isPending}
          className="w-full bg-primary text-white font-display font-bold text-lg uppercase tracking-widest py-4 px-8 border border-transparent hover:border-red-400 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {isPending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Initiating...</span>
            </>
          ) : (
            <>
              <span>Join the Ritual</span>
              <Skull className="w-5 h-5 group-hover:animate-pulse" />
            </>
          )}
        </motion.button>
        
        <p className="text-center text-xs text-white/30 font-mono mt-4">
          By signing up, you agree to receive signals from the void.
        </p>
      </form>
    </div>
  );
}
