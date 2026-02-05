import { useMemo, useState } from "react";
import { API } from "../api";

function Badge({ status }) {
  if (status === "confirmed") return <span className="badge badgeOk">● confirmed</span>;
  if (status === "canceled") return <span className="badge badgeBad">● canceled</span>;
  return <span className="badge">● {status}</span>;
}

export default function CreateBooking() {
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    start_at: "",
    end_at: "",
    comment: "",
  });

  const [created, setCreated] = useState(null);
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const canSubmit = useMemo(() => {
    return form.full_name.trim() && form.phone.trim() && form.start_at && form.end_at;
  }, [form]);

  const submit = async () => {
    setError("");
    setCreated(null);

    const res = await fetch(`${API}/bookings`, {
      method: "POST",
      headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      setError(data.message || "Ошибка при создании брони");
      return;
    }

    setCreated(data);
  };

  return (
    <div className="page">
      <div className="panel">
        <div className="panelHeader">
          <div>
            <div className="hTitle">Создать бронирование</div>
            <div className="hSub">Введите данные и получите подтверждение в PDF.</div>
          </div>
          <span className="badge">API: {API}</span>
        </div>

        <div className="panelBody">
          <div className="grid">
            <input
              className="input"
              name="full_name"
              placeholder="ФИО"
              value={form.full_name}
              onChange={onChange}
            />

            <input
              className="input"
              name="phone"
              placeholder="Телефон (пример: 8777...)"
              value={form.phone}
              onChange={onChange}
            />

            <div className="row2">
              <div>
                <div className="hSub" style={{ marginBottom: 6 }}>Начало</div>
                <input
                  className="input"
                  name="start_at"
                  type="datetime-local"
                  value={form.start_at}
                  onChange={onChange}
                />
              </div>
              <div>
                <div className="hSub" style={{ marginBottom: 6 }}>Конец</div>
                <input
                  className="input"
                  name="end_at"
                  type="datetime-local"
                  value={form.end_at}
                  onChange={onChange}
                />
              </div>
            </div>

            <textarea
              className="textarea"
              name="comment"
              placeholder="Комментарий (необязательно)"
              value={form.comment}
              onChange={onChange}
            />

            <div className="btnRow">
              <button className="btn" onClick={submit} disabled={!canSubmit} style={{ opacity: canSubmit ? 1 : 0.55 }}>
                Забронировать
              </button>
              <button
                className="btnGhost"
                onClick={() => setForm({ full_name: "", phone: "", start_at: "", end_at: "", comment: "" })}
              >
                Очистить
              </button>
            </div>

            {error && (
              <div className="toast toastErr">
                <b style={{ color: "var(--danger)" }}>Ошибка:</b> {error}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHeader">
          <div>
            <div className="hTitle">Результат</div>
            <div className="hSub">После создания появится код и кнопка PDF.</div>
          </div>
        </div>

        <div className="panelBody">
          {!created ? (
            <div className="card">
              <div className="cardTitle">Пока пусто</div>
              <div className="cardMeta">
                Создай бронирование слева, и тут появятся детали.
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="cardTop">
                <div>
                  <div className="cardTitle">{created.code}</div>
                  <div className="cardMeta">ID: {created.id}</div>
                </div>
                <Badge status={created.status} />
              </div>

              <div className="kv" style={{ marginTop: 6 }}>
                <div className="kvLine"><div className="kvKey">ФИО</div><div className="kvVal">{created.full_name}</div></div>
                <div className="kvLine"><div className="kvKey">Телефон</div><div className="kvVal">{created.phone}</div></div>
                <div className="kvLine"><div className="kvKey">Начало</div><div className="kvVal">{created.start_at}</div></div>
                <div className="kvLine"><div className="kvKey">Конец</div><div className="kvVal">{created.end_at}</div></div>
              </div>

              <div className="btnRow" style={{ marginTop: 10 }}>
                <button
                  className="btn"
                  onClick={() => window.open(`${API}/bookings/${created.id}/pdf`, "_blank")}
                >
                  Скачать PDF
                </button>
                <button className="btnGhost" onClick={() => setCreated(null)}>
                  Скрыть
                </button>
              </div>

              <div className="toast toastOk" style={{ marginTop: 10 }}>
                <b style={{ color: "var(--ok)" }}>Готово:</b> PDF генерируется на Laravel и скачивается по кнопке.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
