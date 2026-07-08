import CrudPage from "../components/CrudPage";

export default function AdminFaq() {
  return (
    <CrudPage
      table="faq_items"
      title="Sıkça Sorulan Sorular"
      singular="Soru"
      searchField="question"
      columns={[
        { name: "question", label: "Soru" },
        { name: "category", label: "Kategori", badge: true },
      ]}
      fields={[
        { name: "question", label: "Soru" },
        { name: "category", label: "Kategori" },
        { name: "sort_order", label: "Sıralama", type: "number" },
        { name: "answer", label: "Cevap", type: "textarea" },
      ]}
    />
  );
}
