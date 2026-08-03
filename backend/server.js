import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import visitorRoute from "./routes/visitor.js";
import dashboardRoute from "./controllers/dashboard.js";
import profileRoute from "./routes/profile.js";
import faqRoutes from "./routes/faq.js";
import footerRoutes from "./routes/footerRoutes.js";
import homeKontakRoutes from "./routes/homeKontakRoutes.js";
import path from "path";
import homeMitraRoutes from "./routes/homeMitraRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import homeProdukRoutes from "./routes/homeProdukRoutes.js";
import settingRoutes from "./routes/SettingRoutes.js";
import userRoutes from "./routes/UserRoutes.js";
import footerColumnRoutes from "./routes/FooterColumnRoutes.js";
import menuRoutes from "./routes/MenuRoutes.js";
import socialMediaRoutes from "./routes/SocialMediaRoute.js";
import SertifikatRoute from "./routes/SertifikatRoute.js";
import KontakMasukRoute from "./routes/KontakMasukRoute.js";
import KegiatanRoute from "./routes/KegiatanRoute.js";
import pageTemplatesRoutes from "./routes/pageTemplates.js";
import halamanRoutes from "./routes/halaman.js";
import sidebarRoutes from "./routes/sidebar.js";
import cmsSidebarRoutes from "./routes/cmsSidebar.js";
import postinganRoutes from "./routes/postingan.js";
import layananRoutes from "./routes/layanan.js";
import produkLayananRoutes from "./routes/produkLayanan.js";
import postinganMenuRoutes from "./routes/postinganMenu.js";
import tipePostinganRoutes from "./routes/tipePostingan.js";
import activityRoutes from "./routes/activity.js";

console.log("1. Server mulai");

import authRoute from "./routes/auth.js";

dotenv.config();

console.log("2. Setelah import");

const app = express();

app.use(cors());
app.use(express.json());
app.use(
    "/uploads",
    express.static(
        path.join(process.cwd(), "uploads")
    )
);
app.use(
  "/api/home-mitra",
  homeMitraRoutes
);

app.use(

    "/api/products",

    productRoutes

);

app.use(

"/api/home-produk",

homeProdukRoutes

);
app.use(

    "/api/settings",

    settingRoutes

);

app.use(

    "/api/users",

    userRoutes

);

app.use("/api/footer-columns", footerColumnRoutes);

app.use("/api/menus", menuRoutes);

app.use("/api/social-media", socialMediaRoutes);

app.use("/api/sertifikat", SertifikatRoute);

app.use("/api/kontak-masuk", KontakMasukRoute);

app.use("/api/kegiatan", KegiatanRoute);

app.use("/api/page-templates", pageTemplatesRoutes);

app.use("/api/halaman",halamanRoutes);

app.use("/api/cms-sidebar", cmsSidebarRoutes);

app.get("/", (req, res) => {
  res.send("Backend COMPRO DIGI Berjalan");
});

app.use(authRoute);
app.use(visitorRoute);
app.use(dashboardRoute);
app.use(profileRoute);
app.use("/api/faq", faqRoutes);
app.use("/api/footer", footerRoutes);
app.use("/api/home-kontak", homeKontakRoutes);
app.use("/api/sidebar", sidebarRoutes);
app.use("/api/postingan", postinganRoutes);
app.use("/api/layanan", layananRoutes);
app.use("/api/produk-layanan", produkLayananRoutes);
app.use("/api/postingan-menu", postinganMenuRoutes);
app.use("/api/tipe-postingan", tipePostinganRoutes);
app.use("/api/activity", activityRoutes);

const PORT = process.env.PORT || 5000;

console.log("3. Sebelum listen");

app.listen(PORT, () => {
  console.log(`✅ Server berjalan di port ${PORT}`);
});

console.log("4. Setelah listen");