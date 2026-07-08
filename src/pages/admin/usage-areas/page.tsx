import CrudPage from "../components/CrudPage";

export default function AdminUsageAreas() {
  return (
    <CrudPage
      table="usage_areas"
      title="Kullanım Alanları"
      singular="Kullanım Alanı"
      autoSlug
      searchField="name"
      columns={[
        { name: "image", label: "", image: true },
        { name: "name", label: "Ad" },
        { name: "slug", label: "Slug" },
      ]}
      fields={[
        { name: "name", label: "Ad" },
        { name: "slug", label: "Slug (URL)", hint: "Boş bırakılırsa addan üretilir" },
        { name: "sort_order", label: "Sıralama", type: "number" },
        { name: "description", label: "Açıklama", type: "textarea" },
        { name: "categories", label: "İlgili Kategori Slug'ları", type: "list", hint: "örn. stand-sistemleri" },
        { name: "image", label: "Görsel", type: "image" },
      ]}
    />
  );
}
