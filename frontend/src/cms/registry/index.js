import ProdukPage from "../../pages/postingan/ProductsPage";
import ProdukCreate from "../../pages/postingan/ProductCreate";
import ProdukEdit from "../../pages/postingan/ProductEdit";
import ProdukDetail from "../../pages/postingan/ProductDetail";

export const TEMPLATE_REGISTRY = {

    produk:{

        code:"produk",

        name:"Produk",

        description:"Template untuk halaman produk.",

        page:ProdukPage,

        create:ProdukCreate,

        edit:ProdukEdit,

        detail:ProdukDetail

    }

};

export function getTemplate(code){

    return TEMPLATE_REGISTRY[code];

}

export function getAllTemplates(){

    return Object.values(TEMPLATE_REGISTRY);

}