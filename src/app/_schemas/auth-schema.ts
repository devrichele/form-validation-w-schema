import { z } from "zod";

export const signUpFormSchema = z
  .object({
    name: z.string().min(2, { message: "Campo Obrigatório" }).max(255),

    email: z.email({ message: "E-mail inválido" }).max(255),
    password: z
      .string()
      .min(8, { message: "Senha deve ter pelo menos 8 caracteres" })
      .max(255),
    confirmPassword: z
      .string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

export type SignUpFormSchema = z.infer<typeof signUpFormSchema>;
