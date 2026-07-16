import { promises as fs } from "fs";
import path from "path";
import type {
  Appointment,
  Article,
  GalleryItem,
  Message,
  Service,
  SiteSettings,
  User,
  Doctor,
  Category,
} from "@/types";
import { seedData } from "@/data/seed";

const DATA_DIR = path.join(process.cwd(), "data");

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    /* ignore */
  }
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, file);
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    await writeJson(file, fallback);
    return fallback;
  }
}

async function writeJson<T>(file: string, data: T): Promise<void> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, file);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function ensureSeeded() {
  await ensureDataDir();
  const marker = path.join(DATA_DIR, ".seeded");
  try {
    await fs.access(marker);
  } catch {
    await writeJson("users.json", seedData.users);
    await writeJson("doctors.json", seedData.doctors);
    await writeJson("services.json", seedData.services);
    await writeJson("categories.json", seedData.categories);
    await writeJson("articles.json", seedData.articles);
    await writeJson("gallery.json", seedData.gallery);
    await writeJson("appointments.json", seedData.appointments);
    await writeJson("messages.json", seedData.messages);
    await writeJson("settings.json", seedData.settings);
    await fs.writeFile(marker, new Date().toISOString(), "utf-8");
  }
}

export async function getUsers() {
  await ensureSeeded();
  return readJson<User[]>("users.json", seedData.users);
}

export async function saveUsers(users: User[]) {
  await writeJson("users.json", users);
}

export async function getDoctors() {
  await ensureSeeded();
  return readJson<Doctor[]>("doctors.json", seedData.doctors);
}

export async function getServices() {
  await ensureSeeded();
  return readJson<Service[]>("services.json", seedData.services);
}

export async function saveServices(services: Service[]) {
  await writeJson("services.json", services);
}

export async function getServiceBySlug(slug: string) {
  const services = await getServices();
  return services.find((s) => s.slug === slug) || null;
}

export async function getCategories() {
  await ensureSeeded();
  return readJson<Category[]>("categories.json", seedData.categories);
}

export async function getArticles() {
  await ensureSeeded();
  return readJson<Article[]>("articles.json", seedData.articles);
}

export async function saveArticles(articles: Article[]) {
  await writeJson("articles.json", articles);
}

export async function getArticleBySlug(slug: string) {
  const articles = await getArticles();
  return articles.find((a) => a.slug === slug) || null;
}

export async function getGallery() {
  await ensureSeeded();
  return readJson<GalleryItem[]>("gallery.json", seedData.gallery);
}

export async function saveGallery(items: GalleryItem[]) {
  await writeJson("gallery.json", items);
}

export async function getAppointments() {
  await ensureSeeded();
  return readJson<Appointment[]>("appointments.json", seedData.appointments);
}

export async function saveAppointments(items: Appointment[]) {
  await writeJson("appointments.json", items);
}

export async function getMessages() {
  await ensureSeeded();
  return readJson<Message[]>("messages.json", seedData.messages);
}

export async function saveMessages(items: Message[]) {
  await writeJson("messages.json", items);
}

export async function getSettings() {
  await ensureSeeded();
  return readJson<SiteSettings>("settings.json", seedData.settings);
}

export async function saveSettings(settings: SiteSettings) {
  await writeJson("settings.json", settings);
}
