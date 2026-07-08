import CrudPage from "../components/CrudPage";

export default function AdminBlog() {
  return (
    <CrudPage
      table="blog_posts"
      title="Blog Yazıları"
      singular="Yazı"
      autoSlug
      searchField="title"
      columns={[
        { name: "image", label: "", image: true },
        { name: "title", label: "Başlık" },
        { name: "category", label: "Kategori", badge: true },
        { name: "author", label: "Yazar" },
      ]}
      fields={[
        { name: "title", label: "Başlık" },
        { name: "slug", label: "Slug (URL)", hint: "Boş bırakılırsa başlıktan üretilir" },
        { name: "category", label: "Kategori" },
        { name: "author", label: "Yazar" },
        { name: "date", label: "Tarih", hint: "örn. 15 Nisan 2026" },
        { name: "read_time", label: "Okuma Süresi", hint: "örn. 5 dk" },
        { name: "sort_order", label: "Sıralama", type: "number" },
        { name: "published", label: "Yayında", type: "toggle" },
        { name: "excerpt", label: "Özet", type: "textarea" },
        { name: "content", label: "İçerik", type: "textarea" },
        { name: "tags", label: "Etiketler", type: "list" },
        { name: "image", label: "Kapak Görseli", type: "image" },
      ]}
      defaults={{ published: true }}
    />
  );
}
