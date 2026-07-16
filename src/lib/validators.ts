import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("ایمیل معتبر نیست"),
  password: z.string().min(6, "رمز عبور حداقل ۶ کاراکتر"),
});

export const appointmentSchema = z.object({
  doctorId: z.string().min(1, "پزشک را انتخاب کنید"),
  serviceId: z.string().min(1, "خدمت را انتخاب کنید"),
  patientName: z.string().min(2, "نام الزامی است"),
  patientPhone: z
    .string()
    .min(10, "شماره تماس معتبر نیست")
    .max(15, "شماره تماس معتبر نیست"),
  patientEmail: z.string().email("ایمیل معتبر نیست").optional().or(z.literal("")),
  date: z.string().min(1, "تاریخ را انتخاب کنید"),
  time: z.string().min(1, "ساعت را انتخاب کنید"),
  notes: z.string().max(500).optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, "نام الزامی است"),
  email: z.string().email("ایمیل معتبر نیست"),
  phone: z.string().optional(),
  subject: z.string().min(3, "موضوع الزامی است"),
  body: z.string().min(10, "پیام خیلی کوتاه است"),
});

export const articleSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(2),
  excerpt: z.string().min(10),
  content: z.string().min(20),
  coverImage: z.string().url().or(z.string().min(1)),
  category: z.string().min(1),
  tags: z.array(z.string()).default([]),
  published: z.boolean().default(true),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export const serviceSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  shortDescription: z.string().min(10),
  fullDescription: z.string().min(20),
  image: z.string().min(1),
  benefits: z.array(z.string()).default([]),
  drawbacks: z.array(z.string()).default([]),
  duration: z.string().min(1),
  priceRange: z.string().min(1),
  category: z.string().min(1),
  faqs: z
    .array(z.object({ question: z.string(), answer: z.string() }))
    .default([]),
  featured: z.boolean().optional(),
});
