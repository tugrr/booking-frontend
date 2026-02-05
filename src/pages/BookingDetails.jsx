import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API } from "../api";

function Badge({ status }) {
  if (status === "confirmed") return <span className="badge badgeOk">● confirmed</span>;
  if (status === "canceled") return <span className="badge badgeBad">● canceled</span>;
  return <span className="badge">● {status}</span>;
}

export default function BookingDetails() {
  const { id } = useParams();
  const [b, setB] = useState(null);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    const res = await fetch(`${API}/bookings/${id}`, { headers: {   "Content-Type": "application/json",
  "Accept": "application/json",
  "ngrok-skip-browser-warning": "true", } });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.message || "Ошибка загрузки");
      return;
    }
    setB(data);
  };

  useEffect(() => { load(); }, [id]);

  const cancel = async () => {
    const res = await fetch(`${API}/bookings/${id}/cancel`, { method: "PATCH", headers: {   "Content-Type": "application/json",
  "Accept": "application/json",
  "ngrok-skip-browser-warning": "true", } });
    if (res.ok) load();
  };

  if (error) return <div className="toast toastErr" style={{ marginTop: 14 }}>{error}</div>;
  if (!b) return <div className="toast" style={{ marginTop: 14 }}>Загрузка...</div>;

  return (
    <div style={{ marginTop: 14 }}>
      <div className="panel">
        <div className="panelHeader">
          <div>
            <div className="hTitle">Бронь {b.code}</div>
            <div className="hSub">Детали бронирования + действия.</div>
          </div>
          <Badge status={b.status} />
        </div>

        <div className="panelBody">
          <div className="kv">
            <div className="kvLine"><div className="kvKey">ФИО</div><div className="kvVal">{b.full_name}</div></div>
            <div className="kvLine"><div className="kvKey">Телефон</div><div className="kvVal">{b.phone}</div></div>
            <div className="kvLine"><div className="kvKey">Начало</div><div className="kvVal">{b.start_at}</div></div>
            <div className="kvLine"><div className="kvKey">Конец</div><div className="kvVal">{b.end_at}</div></div>
            <div className="kvLine"><div className="kvKey">Комментарий</div><div className="kvVal">{b.comment || "—"}</div></div>
          </div>

          <div className="btnRow" style={{ marginTop: 14 }}>
            <button className="btn" onClick={() => window.open(`${API}/bookings/${b.id}/pdf`, "_blank")}>
              Скачать PDF
            </button>
            {b.status !== "canceled" && (
              <button className="btnGhost" onClick={cancel}>
                Отменить
              </button>
            )}
            <Link className="btnGhost" to="/bookings">Назад</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
