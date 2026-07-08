import CrudPage from "../components/CrudPage";

export default function AdminReferences() {
  return (
    <CrudPage
      table="refs"
      title="Referanslar"
      singular="Referans"
      searchField="company"
      columns={[
        { name: "image", label: "", image: true },
        { name: "company", label: "Firma" },
        { name: "person", label: "Kişi" },
        { name: "city", label: "Şehir", badge: true },
      ]}
      fields={[
        { name: "company", label: "Firma" },
        { name: "person", label: "Kişi" },
        { name: "city", label: "Şehir" },
        { name: "sector", label: "Sektör" },
        { name: "rating", label: "Puan (1-5)", type: "number" },
        { name: "sort_order", label: "Sıralama", type: "number" },
        { name: "comment", label: "Yorum", type: "textarea" },
        { name: "image", label: "Fotoğraf", type: "image" },
        { name: "logo", label: "Logo", type: "image" },
      ]}
    />
  );
}
