import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProfileEdit from "./ProfileEdit";
import BerandaSetting from "./settings/BerandaSetting";
import FaqSetting from "./settings/FaqSetting";
import FooterSetting from "./settings/FooterSetting";
import HomeKontakSetting from "./settings/HomeKontakSetting";
import HomeKegiatanSetting from "./settings/HomeKegiatanSetting";
import HomeMitraSetting from "./settings/HomeMitraSetting";
import HomeProdukSetting from "./settings/HomeProdukSetting";
import ProductsPage from "./postingan/ProductsPage";
import ProductCreate from "./postingan/ProductCreate";
import ProductDetail from "./postingan/ProductDetail";
import ProductEdit from "./postingan/ProductEdit";
import HomeTentangDigiSetting from "./settings/HomeTentangDigiSetting";
import HomeVisiMisiSetting from "./settings/HomeVisiMisiSetting";
import PengaturanLainnya from "./settings/PengaturanLainnya";
import BuatPengaturanLainnya from "./settings/BuatPengaturanLainnya";
import EditPengaturanLainnya from "./settings/EditPengaturanLainnya";
import DetailPengaturanLainnya from "./settings/DetailPengaturanLainnya";
import UsersPage from "./users/UsersPage";
import UserCreate from "./users/UserCreate";
import UserEdit from "../pages/users/UserEdit";
import UserDetail from "../pages/users/UserDetail";
import FooterColumnPage from "../pages/footer/FooterColumnPage";
import FooterColumnCreate from "../pages/footer/FooterColumnCreate";
import FooterColumnEdit from "../pages/footer/FooterColumnEdit";
import FooterContent from "../pages/master/FooterContent";
import FooterContentCreate from "../pages/master/FooterContentCreate";
import FooterContentEdit from "../pages/master/FooterContentEdit";
import MenuPage from "./menu/MenuPage";
import MenuCreate from "./menu/MenuCreate";
import MenuEdit from "./menu/MenuEdit";
import MenuDetail from "./menu/MenuDetail";
import SosialMediaPage from "./socialmedia/SosialMediaPage";
import SosialMediaCreate from "./socialmedia/SosialMediaCreate";
import SosialMediaEdit from "./socialmedia/SosialMediaEdit";
import SertifikatPage from "./Sertifikat/SertifikatPage";
import SertifikatCreate from "./Sertifikat/SertifikatCreate";
import SertifikatEdit from "./Sertifikat/SertifikatEdit";
import KontakMasukPage from "./kontak/KontakMasukPage";
import KontakMasukDetail from "./kontak/KontakMasukDetail";
import KegiatanPage from "./kegiatan/KegiatanPage";
import KegiatanCreate from "./kegiatan/KegiatanCreate";
import KegiatanEdit from "./kegiatan/KegiatanEdit";
import KegiatanDetail from "./kegiatan/KegiatanDetail";
import HalamanPage from "./halaman/HalamanPage";
import HalamanCreate from "./halaman/HalamanCreate";
import HalamanDetail from "./halaman/HalamanDetail";
import HalamanEdit from "./halaman/HalamanEdit";
import BlogPage from "./postingan/BlogPage";
import BlogCreate from "./postingan/BlogCreate";
import BlogEdit from "./postingan/BlogEdit";
import Karir from "./postingan/Karir";
import LayananPage from "./postingan/LayananPage";
import LayananCreate from "./postingan/LayananCreate";
import LayananDetail from "./postingan/LayananDetail";
import LayananEdit from "./postingan/LayananEdit";
import ProdukLayananPage from "./postingan/ProdukLayananPage";
import ProdukLayananCreate from "./postingan/ProdukLayananCreate";
import ProdukLayananDetail from "./postingan/ProdukLayananDetail";
import ProdukLayananEdit from "./postingan/ProdukLayananEdit";
import SemuaPostinganPage from "./postingan/SemuaPostinganPage";
import SemuaPostinganCreate from "./postingan/SemuaPostinganCreate";
import SemuaPostinganEdit from "./postingan/SemuaPostinganEdit";
import KonfirmasiPostingan from "./semuapostingan/KonfirmasiPostingan";
import TipePage from "./tipe/TipePage";
import TipeCreate from "./tipe/TipeCreate";
import TipeEdit from "./tipe/TipeEdit";
import ActivityPage from "./ActivityPage";

import DashboardHome from "./DashboardHome";
import Profile from "./Profile";
import { useState, useEffect } from "react";
import axios from "axios";

import "../styles/Dashboard.css";

function Dashboard() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedFooterColumn, setSelectedFooterColumn] = useState(null);
  const [refreshUsers, setRefreshUsers] = useState(0);
  const [refreshFooterColumns, setRefreshFooterColumns] = useState(0);
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [selectedSocialMedia, setSelectedSocialMedia] = useState(null);
  const [selectedSertifikat, setSelectedSertifikat] = useState(null);
  const [selectedKontak, setSelectedKontak] = useState(null);
  const [selectedKegiatan, setSelectedKegiatan] = useState(null);
  const [selectedHalaman, setSelectedHalaman] = useState(null);
  const [selectedPostinganId, setSelectedPostinganId] = useState(null);
  const [selectedLayananId, setSelectedLayananId] = useState(null);
  const [selectedProdukLayananId, setSelectedProdukLayananId] = useState(null);
const [selectedPostingan, setSelectedPostingan] = useState(null);
const [selectedTipeId, setSelectedTipeId] = useState(null);
const [selectedSetting, setSelectedSetting] = useState(null);
const [sidebarVersion, setSidebarVersion] = useState(0);
const [selectedFooter, setSelectedFooter] = useState(null);

const refreshSidebar = () => {
    setSidebarVersion(prev => prev + 1);
};

  const [profile, setProfile] = useState({
    nama: "",
    email: "",
    phone: "",
    photo: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/profile");

      setProfile(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const pages = {
    dashboard: <DashboardHome
    setCurrentPage={setCurrentPage}
/>,
    footerSetting: <FooterSetting />,
    homeKontakSetting: <HomeKontakSetting />,
    homeKegiatanSetting: <HomeKegiatanSetting />,
    homeMitraSetting: <HomeMitraSetting />,
    homeProdukSetting: <HomeProdukSetting />,
    productsSetting: (
      <ProductsPage
        setCurrentPage={setCurrentPage}
        setSelectedProduct={setSelectedProduct}
      />
    ),

    productCreate: <ProductCreate setCurrentPage={setCurrentPage} />,
    productsSetting: (
      <ProductsPage
        setCurrentPage={setCurrentPage}
        setSelectedProduct={setSelectedProduct}
      />
    ),

    productDetail: (
      <ProductDetail
        setCurrentPage={setCurrentPage}
        selectedProduct={selectedProduct}
      />
    ),
    homeTentangDigiSetting: <HomeTentangDigiSetting />,

    pengaturanLainnya: (
    <PengaturanLainnya
        setCurrentPage={setCurrentPage}
        setSelectedSetting={setSelectedSetting}
    />
),

    buatPengaturanLainnya: (
      <BuatPengaturanLainnya setCurrentPage={setCurrentPage} />
    ),

editPengaturanLainnya: (
    <EditPengaturanLainnya
        setCurrentPage={setCurrentPage}
        selectedSetting={selectedSetting}
    />
),

detailPengaturanLainnya: (
    <DetailPengaturanLainnya
        setCurrentPage={setCurrentPage}
        selectedSetting={selectedSetting}
    />
),

    usersPage: (
      <UsersPage
        setCurrentPage={setCurrentPage}
        setSelectedUser={setSelectedUser}
        refreshKey={refreshUsers}
      />
    ),

    userCreate: <UserCreate setCurrentPage={setCurrentPage} />,

    faqSetting: <FaqSetting />,
    berandaSetting: <BerandaSetting />,
    productEdit: (
      <ProductEdit
        setCurrentPage={setCurrentPage}
        selectedProduct={selectedProduct}
      />
    ),

    homeVisiMisiSetting: <HomeVisiMisiSetting />,

    userEdit: (
      <UserEdit
        setCurrentPage={setCurrentPage}
        selectedUser={selectedUser}
        setRefreshUsers={setRefreshUsers}
      />
    ),

    userDetail: (
      <UserDetail selectedUser={selectedUser} setCurrentPage={setCurrentPage} />
    ),
    footerColumnPage: (
      <FooterColumnPage
        setCurrentPage={setCurrentPage}
        selectedFooterColumn={selectedFooterColumn}
        setSelectedFooterColumn={setSelectedFooterColumn}
        refreshKey={refreshFooterColumns}
      />
    ),

    footerColumnCreate: (
      <FooterColumnCreate
        setCurrentPage={setCurrentPage}
        setRefreshFooterColumns={setRefreshFooterColumns}
      />
    ),

    footerColumnEdit: (
      <FooterColumnEdit
        setCurrentPage={setCurrentPage}
        selectedFooterColumn={selectedFooterColumn}
      />
    ),

    footerContent: (
  <FooterContent
    footerColumnId={selectedFooterColumn?.id}
    setCurrentPage={setCurrentPage}
  selectedFooter={selectedFooter}
  setSelectedFooter={setSelectedFooter}
/>
),

footerContentEdit: (
  <FooterContentEdit
    footerColumnId={selectedFooterColumn?.id}
    selectedFooter={selectedFooter}
    setCurrentPage={setCurrentPage}
  />
),

    menuPage: (
      <MenuPage
        setCurrentPage={setCurrentPage}
        setSelectedMenu={setSelectedMenu}
      />
    ),

    menuCreate: <MenuCreate setCurrentPage={setCurrentPage} />,

    menuEdit: (
      <MenuEdit setCurrentPage={setCurrentPage} selectedMenu={selectedMenu} />
    ),

    menuDetail: (
      <MenuDetail setCurrentPage={setCurrentPage} selectedMenu={selectedMenu} />
    ),

    socialMediaPage: (
      <SosialMediaPage
        setCurrentPage={setCurrentPage}
        setSelectedSocialMedia={setSelectedSocialMedia}
      />
    ),

    socialMediaCreate: <SosialMediaCreate setCurrentPage={setCurrentPage} />,

    socialMediaEdit: (
      <SosialMediaEdit
        setCurrentPage={setCurrentPage}
        selectedSocialMedia={selectedSocialMedia}
      />
    ),

    sertifikatPage: (
      <SertifikatPage
        setCurrentPage={setCurrentPage}
        setSelectedSertifikat={setSelectedSertifikat}
      />
    ),

    sertifikatCreate: <SertifikatCreate setCurrentPage={setCurrentPage} />,

    sertifikatEdit: (
      <SertifikatEdit
        setCurrentPage={setCurrentPage}
        selectedSertifikat={selectedSertifikat}
      />
    ),

    kontakMasukPage: (
      <KontakMasukPage
        setCurrentPage={setCurrentPage}
        setSelectedKontak={setSelectedKontak}
      />
    ),

    kontakMasukDetail: (
      <KontakMasukDetail
        selectedKontak={selectedKontak}
        setCurrentPage={setCurrentPage}
      />
    ),

    kegiatanPage: (
      <KegiatanPage
        setCurrentPage={setCurrentPage}
        setSelectedKegiatan={setSelectedKegiatan}
      />
    ),
    kegiatanCreate: <KegiatanCreate setCurrentPage={setCurrentPage} />,
    kegiatanEdit: (
      <KegiatanEdit
        setCurrentPage={setCurrentPage}
        selectedKegiatan={selectedKegiatan}
      />
    ),

    kegiatanDetail: (
      <KegiatanDetail
        selectedKegiatan={selectedKegiatan}
        setCurrentPage={setCurrentPage}
      />
    ),

    halamanPage: (
      <HalamanPage
        setCurrentPage={setCurrentPage}
        setSelectedHalaman={setSelectedHalaman}
      />
    ),

    halamanCreate: <HalamanCreate setCurrentPage={setCurrentPage} />,

    halamanEdit: (
      <HalamanEdit
        setCurrentPage={setCurrentPage}
        selectedHalaman={selectedHalaman}
      />
    ),

    halamanDetail: (
      <HalamanDetail
        setCurrentPage={setCurrentPage}
        selectedHalaman={selectedHalaman}
      />
    ),

    blogPage: (
      <BlogPage
        setCurrentPage={setCurrentPage}
        setSelectedPostinganId={setSelectedPostinganId}
      />
    ),

    blogCreate: <BlogCreate setCurrentPage={setCurrentPage} />,

    blogEdit: (
      <BlogEdit
        postinganId={selectedPostinganId}
        setCurrentPage={setCurrentPage}
      />
    ),

    karirPage: <Karir setCurrentPage={setCurrentPage} />,

    layananPage: (
      <LayananPage
        setCurrentPage={setCurrentPage}
        setSelectedLayananId={setSelectedLayananId}
      />
    ),

    layananCreate: (
      <LayananCreate
        setCurrentPage={setCurrentPage}
        setSelectedLayananId={setSelectedLayananId}
      />
    ),

    layananDetail: (
      <LayananDetail
        layananId={selectedLayananId}
        setCurrentPage={setCurrentPage}
      />
    ),

    layananEdit: (
      <LayananEdit
        layananId={selectedLayananId}
        setCurrentPage={setCurrentPage}
      />
    ),

    produkLayananPage: (
      <ProdukLayananPage
        setCurrentPage={setCurrentPage}
        setSelectedProdukLayananId={setSelectedProdukLayananId}
      />
    ),

    produkLayananCreate: (
      <ProdukLayananCreate setCurrentPage={setCurrentPage} />
    ),

    produkLayananDetail: (
      <ProdukLayananDetail
        id={selectedProdukLayananId}
        setCurrentPage={setCurrentPage}
      />
    ),

    produkLayananEdit: (
      <ProdukLayananEdit
        id={selectedProdukLayananId}
        setCurrentPage={setCurrentPage}
      />
    ),

    produkLayananEdit: (
  <ProdukLayananEdit
    id={selectedProdukLayananId}
    setCurrentPage={setCurrentPage}
  />
),

semuaPostinganPage: (
<SemuaPostinganPage
    setCurrentPage={setCurrentPage}
    setSelectedPostingan={setSelectedPostingan}
/>
),

semuaPostinganCreate: (
  <SemuaPostinganCreate
    setCurrentPage={setCurrentPage}
  />
),

semuaPostinganEdit: (
  <SemuaPostinganEdit
    setCurrentPage={setCurrentPage}
    selectedPostingan={selectedPostingan}
  />
),

konfirmasiPostingan: (
    <KonfirmasiPostingan
        setCurrentPage={setCurrentPage}
        setSelectedHalaman={setSelectedHalaman}
    />
),

tipePostingan: (
<TipePage
    setCurrentPage={setCurrentPage}
    setSelectedTipeId={setSelectedTipeId}
/>
),


tipeCreate: (
  <TipeCreate
    setCurrentPage={setCurrentPage}
  />
),

tipeEdit: (
  <TipeEdit
    setCurrentPage={setCurrentPage}
    tipeId={selectedTipeId}
  />
),

activityPage: (
  <ActivityPage />
),

    profile: <Profile profile={profile} setCurrentPage={setCurrentPage} />,

    profileEdit: (
      <ProfileEdit
        profile={profile}
        setProfile={setProfile}
        setCurrentPage={setCurrentPage}
      />
    ),
  };

  let dynamicPage = pages[currentPage];

if (currentPage.startsWith("footerContent_")) {
  const footerColumnId = currentPage.replace(
    "footerContent_",
    ""
  );

  dynamicPage = (
    <FooterContent
      footerColumnId={footerColumnId}
      setCurrentPage={setCurrentPage}
      selectedFooter={selectedFooter}
      setSelectedFooter={setSelectedFooter}
    />
  );
}

if (currentPage.startsWith("footerContentCreate_")) {
  const footerColumnId = currentPage.replace(
    "footerContentCreate_",
    ""
  );

  dynamicPage = (
    <FooterContentCreate
      footerColumnId={footerColumnId}
      setCurrentPage={setCurrentPage}
    />
  );
}

if (currentPage.startsWith("footerContentEdit_")) {
  const footerColumnId = currentPage.replace(
    "footerContentEdit_",
    ""
  );

  dynamicPage = (
    <FooterContentEdit
      footerColumnId={footerColumnId}
      selectedFooter={selectedFooter}
      setCurrentPage={setCurrentPage}
    />
  );
}

  return (
    <div className="dashboard">
<Sidebar
    currentPage={currentPage}
    setCurrentPage={setCurrentPage}
    collapsed={collapsed}
    sidebarVersion={sidebarVersion}
/>

      <div className="main-content">
        <Navbar setCurrentPage={setCurrentPage} profile={profile} 
            collapsed={collapsed}
    setCollapsed={setCollapsed}/>

        <div className="content">{dynamicPage}</div>

        <Footer />
      </div>
    </div>
  );
}

export default Dashboard;
