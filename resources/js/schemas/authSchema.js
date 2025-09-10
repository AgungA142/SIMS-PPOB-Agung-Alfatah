import { z } from 'zod';

// Register schema
export const registerSchema = z.object({
    email: z
        .string()
        .min(1, 'Email wajib diisi')
        .email('Format email tidak valid'),
    first_name: z
        .string()
        .min(1, 'Nama depan wajib diisi')
        .min(2, 'Nama depan minimal 2 karakter'),
    last_name: z
        .string()
        .min(1, 'Nama belakang wajib diisi')
        .min(2, 'Nama belakang minimal 2 karakter'),
    password: z
        .string()
        .min(1, 'Password wajib diisi')
        .min(8, 'Password minimal 8 karakter'),
    confirmPassword: z
        .string()
        .min(1, 'Konfirmasi password wajib diisi')
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Password tidak sama',
    path: ['confirmPassword']
});

// Login schema (untuk nanti)
export const loginSchema = z.object({
    email: z
        .string()
        .min(1, 'Email wajib diisi')
        .email('Format email tidak valid'),
    password: z
        .string()
        .min(1, 'Password wajib diisi')
});
