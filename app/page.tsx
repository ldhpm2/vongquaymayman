export default function Home() {
  return (
    <main style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🎯 App Sinh Đề Toán THPT</h1>
      <p>Bấm nút để tạo đề</p>
      <button onClick={() => alert("Đã tạo đề!")}>
        Tạo đề
      </button>
    </main>
  );
}
