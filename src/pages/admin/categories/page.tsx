import CrudPage from "../components/CrudPage";

export default function AdminCategories() {
  return (
    <CrudPage
      table="categories"
      title="Kategoriler"
      singular="Kategori"
      autoSlug
      searchField="name"
      columns={[
        { name: "image", label: "", image: true },
        { name: "name", label: "Ad" },
        { name: "slug", label: "Slug" },
        { name: "product_count", label: "Ürün", badge: true },
      ]}
      fields={[
        { name: "name", label: "Kategori Adı" },
        { name: "slug", label: "Slug (URL)", hint: "Boş bırakılırsa addan üretilir" },
        { name: "icon", label: "İkon (remixicon)", hint: "örn. ri-layout-top-line" },
        { name: "product_count", label: "Ürün Sayısı", type: "number" },
        { name: "sort_order", label: "Sıralama", type: "number" },
        { name: "description", label: "Açıklama", type: "textarea" },
        { name: "image", label: "Görsel", type: "image" },
      ]}
    />
  );
}
