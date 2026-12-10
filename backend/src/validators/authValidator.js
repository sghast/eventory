import { z } from 'zod'

export const registroSchema = z.object({
    firstName: z.string()
        .trim()
        .min(1, 'Los nombres son obligatorios'),

    lastName: z.string()
        .trim()
        .min(1, 'Los apellidos son obligatorios'),

    alias: z.string()
        .trim()
        .min(1, 'El alias es obligatorio'),

    email: z.string()
        .trim()
        .email('El correo electrónico no es válido')
        .toLowerCase(),

    password: z.string()
        .min(8, 'La contraseña debe tener al menos 8 caracteres')
        .regex(/[A-Z]/, 'Debe contener una mayúscula')
        .regex(/[a-z]/, 'Debe contener una minúscula')
        .regex(/[0-9]/, 'Debe contener un número')
        .regex(/[^A-Za-z0-9]/, 'Debe contener un carácter especial'),

    confirmPassword: z.string()
        .min(1, 'Debes confirmar la contraseña')
}).refine(
    (data) => data.password === data.confirmPassword,
    {
        message: 'Las contraseñas no coinciden',
        path: ['confirmPassword']
    }
)

export const loginSchema = z.object({
    email: z.string()
        .trim()
        .email('El correo electrónico no es válido')
        .toLowerCase(),

    password: z.string()
        .min(1, 'La contraseña es obligatoria')
})
