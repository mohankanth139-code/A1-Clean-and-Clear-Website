import { Router } from "express";
import { randomUUID } from "node:crypto";

const router = Router();

const services = [
  { id: "mobile-detailing", slug: "mobile-car-detailing", name: "Mobile Car Detailing", summary: "A fresh, polished finish wherever your car is parked.", description: "Interior resets and exterior care brought to your home or workplace.", icon: "car", imageUrl: null },
  { id: "pressure-washing", slug: "pressure-washing", name: "Pressure Washing", summary: "Restore the clean look of driveways, siding, patios, and more.", description: "Thoughtful surface cleaning for the places that make your property feel cared for.", icon: "droplets", imageUrl: null },
  { id: "bin-cleaning", slug: "garbage-bin-cleaning", name: "Garbage Bin Cleaning", summary: "A cleaner, better-smelling bin without the hassle.", description: "A practical recurring service for keeping outdoor bins fresh and sanitary.", icon: "recycle", imageUrl: null },
  { id: "junk-removal", slug: "junk-removal", name: "Junk Removal", summary: "Clear the clutter and get your space back.", description: "Convenient removal help for household and property cleanouts.", icon: "truck", imageUrl: null },
  { id: "leaf-cleaning", slug: "leaf-cleaning", name: "Leaf Cleaning", summary: "Tidy up seasonal buildup before it becomes a bigger job.", description: "Seasonal leaf cleanup for a more usable, cared-for property.", icon: "leaf", imageUrl: null },
  { id: "snow-removal", slug: "snow-removal", name: "Snow Removal", summary: "Keep walkways and access points ready after a snowfall.", description: "Dependable seasonal support for snow-clearing needs.", icon: "snowflake", imageUrl: null },
];

const site = {
  businessName: "A1 Clean & Clear",
  founded: 2026,
  address: "407 4th Ave Apt F, Coralville, Iowa 52241",
  phone: "319-512-6848",
  hours: "Monday–Friday · 9 AM–5 PM",
  reviewUrl: "",
  serviceAreas: ["Coralville", "Iowa City", "North Liberty"],
  socialLinks: [],
};

const faqs = [
  { id: "faq-1", question: "What areas do you serve?", answer: "A1 Clean & Clear is based in Coralville, Iowa. Reach out with your address and service needs so we can confirm availability before you book." },
  { id: "faq-2", question: "How do I get a quote?", answer: "Use the separate Get a Quote form with your service, property details, and any helpful photos. We will review your request and follow up." },
  { id: "faq-3", question: "Do you offer recurring service?", answer: "Some services may be a good fit for recurring visits. Include that preference in your quote request and we will discuss the options available for your property." },
  { id: "faq-4", question: "Can you clean around my schedule?", answer: "Our stated hours are Monday through Friday, 9 AM to 5 PM. Add your preferred date to a quote request and we will confirm scheduling options." },
];

const gallery = [
  { id: "gallery-1", title: "Driveway refresh", category: "Pressure Washing", type: "image", imageUrl: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=85", afterUrl: null, alt: "Clean residential driveway and walkway" },
  { id: "gallery-2", title: "A cleaner first impression", category: "Exterior Care", type: "image", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=85", afterUrl: null, alt: "Bright home exterior after cleaning" },
  { id: "gallery-3", title: "Mobile detailing", category: "Mobile Car Detailing", type: "image", imageUrl: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1200&q=85", afterUrl: null, alt: "Detailed blue car exterior" },
  { id: "gallery-4", title: "Before & after project", category: "Seasonal Cleanup", type: "before_after", imageUrl: "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1200&q=85", afterUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85", alt: "Residential yard before and after cleanup" },
];

const testimonials = [
  { id: "seed-1", name: "Customer testimonial coming soon", location: "Coralville, IA", rating: 5, text: "We are building our customer community and will share approved feedback here.", status: "approved", createdAt: "2026-01-01T00:00:00.000Z" },
];
const quotes: Array<Record<string, unknown>> = [];
const contacts: Array<Record<string, unknown>> = [];

router.get("/site", (_req, res) => res.json(site));
router.get("/services", (_req, res) => res.json(services));
router.get("/gallery", (_req, res) => res.json(gallery));
router.get("/faqs", (_req, res) => res.json(faqs));
router.get("/testimonials", (_req, res) => res.json(testimonials.filter((item) => item.status === "approved")));

router.post("/testimonials", (req, res) => {
  const record = { id: randomUUID(), ...req.body, status: "pending", createdAt: new Date().toISOString() };
  testimonials.unshift(record);
  res.status(201).json({ id: record.id, message: "Thank you. Your review is pending approval." });
});

router.post("/contact-messages", (req, res) => {
  const record = { id: randomUUID(), ...req.body, status: "new", createdAt: new Date().toISOString() };
  contacts.unshift(record);
  res.status(201).json({ id: record.id, message: "Thanks for reaching out. We’ll be in touch soon." });
});

router.post("/quote-requests", (req, res) => {
  const record = { id: randomUUID(), ...req.body, status: "new", notes: "", createdAt: new Date().toISOString() };
  quotes.unshift(record);
  res.status(201).json({ id: record.id, message: "Your quote request is in. We’ll review the details and follow up." });
});

router.get("/admin/dashboard", (_req, res) => {
  res.json({
    pendingTestimonials: testimonials.filter((item) => item.status === "pending").length,
    openQuotes: quotes.filter((item) => !["completed", "archived"].includes(String(item.status))).length,
    unreadMessages: contacts.filter((item) => item.status === "new").length,
    galleryItems: gallery.length,
    recentActivity: [...quotes, ...contacts, ...testimonials].slice(0, 5).map((item) => ({
      label: item.name ? `${item.name} submitted an item` : "New activity",
      timestamp: item.createdAt,
    })),
  });
});

router.get("/admin/quotes", (_req, res) => res.json(quotes));
router.patch("/admin/quotes/:id", (req, res) => {
  const item = quotes.find((quote) => quote.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Quote not found" });
  Object.assign(item, req.body);
  return res.json(item);
});
router.get("/admin/testimonials", (_req, res) => res.json(testimonials));
router.patch("/admin/testimonials/:id", (req, res) => {
  const item = testimonials.find((testimonial) => testimonial.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Testimonial not found" });
  Object.assign(item, req.body);
  return res.json(item);
});

export default router;