import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API } from "../api";

function Badge({ status }) {
  if (status === "confirmed") return <span className="badge badgeOk">● confirmed</span>;
  if (status === "canceled") return <span className="badge badgeBad">● canceled</span>;
  return <span className="badge">● {status}</span>;
}

export default function BookingList() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
const res = await fetch(`${API}/bookings`, {
  headers: {
    "Accept": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
});
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.message || "Ошибка загрузки списка");
      return;
    }
    setItems(data.data || []);
  };

  useEffect(() => { load(); }, []);

  return (
    <div style={{ marginTop: 14 }}>
      <div className="panel">
        <div className="panelHeader">
          <div>
            <div className="hTitle">Список бронирований</div>
            <div className="hSub">Последние записи из базы (paginate 20).</div>
          </div>
          <button className="btnGhost" onClick={load}>Обновить</button>
        </div>

        <div className="panelBody">
          {error && <div className="toast toastErr">{error}</div>}

          <div className="grid">
            {items.length === 0 && !error && (
              <div className="card">
                <div className="cardTitle">Пока нет записей</div>
                <div className="cardMeta">Создай бронирование на главной странице.</div>
              </div>
            )}

            {items.map((b) => (
              <div key={b.id} className="card">
                <div className="cardTop">
                  <div>
                    <div className="cardTitle">{b.code} — {b.full_name}</div>
                    <div className="cardMeta">
                      {b.start_at} → {b.end_at}<br/>
                      phone: {b.phone}
                    </div>
                  </div>
                  <Badge status={b.status} />
                </div>

                <div className="btnRow">
                  <Link className="btnGhost" to={`/bookings/${b.id}`}>Открыть</Link>
                  <button className="btnGhost" onClick={() => window.open(`${API}/bookings/${b.id}/pdf`, "_blank")}>
                    PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
